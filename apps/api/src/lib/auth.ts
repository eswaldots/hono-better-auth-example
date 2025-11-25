import { betterAuth, generateId } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { eq } from "drizzle-orm";
import { admin, apiKey, bearer, multiSession, openAPI, organization } from "better-auth/plugins";
import * as schema from "../core/db/schema/auth.js";

import { db } from "../core/db/index.js";
import { project } from "../core/db/schema/project.js";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema: {
      ...schema
    }
  }),
  user: {
    deleteUser: {
      enabled: true
    }
  },
  databaseHooks: {
    session: {
      create: {
        before: async (session) => {
          const data = db.select({ id: schema.member.organizationId }).from(schema.member).where(eq(schema.member.userId, session.userId)).limit(1).get();

          return { data: { ...session, activeOrganizationId: data?.id } }
        }
      }
    },
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: true
  },
  trustedOrigins: [process.env.FRONTEND_URL!],
  plugins: [
    openAPI(),
    apiKey({
      enableSessionForAPIKeys: true
    }),
    admin(),
    multiSession(),
    bearer(),
    organization({
      organizationHooks: {
        afterCreateOrganization: async (ctx) => {
          await db.insert(project).values({ name: "My first project", organizationId: ctx.organization.id, id: generateId() })
        }
      }
    }),
  ]
});

export type AuthType = {
  user: typeof auth.$Infer.Session.user | null
  session: typeof auth.$Infer.Session.session | null
}
