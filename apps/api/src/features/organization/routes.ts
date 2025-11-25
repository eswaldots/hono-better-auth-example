import { projectRouter } from "./project/routes.js";
import { OpenAPIHono } from "@hono/zod-openapi";

export const organizationRouter = new OpenAPIHono();

organizationRouter.route("/:organizationId/project/", projectRouter)
