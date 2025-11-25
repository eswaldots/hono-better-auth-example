import { getAllOrganizationProjects, getProjectById } from "./controller.js";
import type { AuthType } from "../../../lib/auth.js";
import { createRoute, OpenAPIHono } from "@hono/zod-openapi";
import { z } from '@hono/zod-openapi'
import { ProjectSchema } from "./schemas.js";

const ProjectParams = z.object({
  projectId: z
    .string()
    .min(3)
    .openapi({
      param: {
        name: 'projectId',
        in: 'path',
      },
      example: '1212121',
    }),
  organizationId: z
    .string()
    .min(3)
    .openapi({
      param: {
        name: 'organizationId',
        in: 'path',
      },
      example: '1212121',
    }),
})

const ProjectListParams = z.object({
  organizationId: z
    .string()
    .min(3)
    .openapi({
      param: {
        name: 'organizationId',
        in: 'path',
      },
      example: '1212121',
    }),
})

export const projectRouter = new OpenAPIHono<{ Variables: AuthType }>();

projectRouter.use("*", async (c, next) => {
  const session = c.get("session");

  if (!session) {
    return c.json({ message: "Unathorized" }, 403)
  }

  await next()
});

projectRouter.openapi(createRoute({
  method: 'get', path: '/{projectId}', request: { params: ProjectParams }, responses: {
    200: {
      content: {
        'application/json': {
          schema: ProjectSchema,
        },
      },
      description: 'Retrieve the project',
    },
    404: {
      content: {
        'application/json': {
          schema: z.object({
            message: z.string()
          })

        },
      },
      description: 'Project not found',
    }
  },
}), getProjectById)

projectRouter.openapi(createRoute({
  method: 'get', path: '/', request: { params: ProjectListParams }, responses: {
    200: {
      content: {
        'application/json': {
          schema: ProjectSchema.array(),
        },
      },
      description: 'Retrieve the project',
    },
    404: {
      content: {
        'application/json': {
          schema: z.object({
            message: z.string()
          })

        },
      },
      description: 'Organization not found',
    }
  },
}), getAllOrganizationProjects)
