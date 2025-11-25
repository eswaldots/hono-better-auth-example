import { eq, and } from "drizzle-orm"
import { db } from "../../../core/db/index.js"
import { project } from "../../../core/db/schema/project.js"
import type { Context } from "hono";
import { member } from "../../../core/db/schema/auth.js";

export const getProjectById = async (c: Context) => {
  const { organizationId, projectId } = c.req.param();

  const [data] = await db.selectDistinct().from(project).where(eq(project.id, projectId)).limit(1);

  if (data.organizationId !== organizationId) {
    return c.json({ message: "Not found" }, 404)
  }

  return c.json({ ...data }, 200)
}

export const getAllOrganizationProjects = async (c: Context) => {
  const user = c.get("user");

  const { organizationId } = c.req.param()

  const [isMember] = await db.selectDistinct().from(member).where(and(eq(member.organizationId, organizationId), eq(member.userId, user.id)));

  if (!isMember) {
    return c.json({ message: "Not found" }, 404)
  }

  const data = await db.select().from(project).where(eq(project.organizationId, organizationId));

  return c.json(data, 200)
}
