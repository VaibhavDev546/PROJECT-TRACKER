import { z } from 'zod';
import { text, date, url, notEmpty, pageQuery } from './validators.js';

export const projectStatus = z.enum(['PLANNING', 'IN_PROGRESS', 'ON_HOLD', 'COMPLETED', 'ARCHIVED']);

export const createProjectSchema = z
  .object({
    name: text(150),
    description: text(5000),
    technologies: z.array(text(50)).max(50).optional(),
    githubUrl: url.nullable().optional(),
    liveUrl: url.nullable().optional(),
    startDate: date.nullable().optional(),
    targetDate: date.nullable().optional(),
    status: projectStatus.optional(),
  })
  .strict();

export const updateProjectSchema = notEmpty(createProjectSchema);
export const statusSchema = z.object({ status: projectStatus }).strict();

export const listProjectsSchema = pageQuery.extend({
  search: z.string().trim().max(150).optional(),
  status: projectStatus.optional(),
  sortBy: z.enum(['createdAt', 'targetDate']).default('createdAt'),
  order: z.enum(['asc', 'desc']).default('desc'),
});
