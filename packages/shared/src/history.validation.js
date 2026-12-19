import { z } from 'zod';
import { pageQuery } from './validators.js';

const instant = z.string().datetime({ offset: true }).transform((value) => new Date(value));

export const historyQuery = pageQuery.extend({
  projectId: z.string().uuid().optional(),
  moduleId: z.string().uuid().optional(),
  action: z.string().regex(/^[A-Z_]{1,50}$/).optional(),
  from: instant.optional(),
  to: instant.optional(),
});
