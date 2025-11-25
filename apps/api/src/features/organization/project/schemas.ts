import { createSelectSchema } from 'drizzle-zod';
import { project } from '../../../core/db/schema/project.js';

export const ProjectSchema = createSelectSchema(project)
