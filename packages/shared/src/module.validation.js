import { z } from 'zod';
import { text, date, notEmpty } from './validators.js';

export const moduleStatus = z.enum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'ON_HOLD']);

export const createModuleSchema = z
  .object({
    name: text(150),
    description: text(5000),
    status: moduleStatus.optional(),
    startDate: date.nullable().optional(),
    order: z.number().int().min(0).max(1000000).optional(),
  })
  .strict();

export const updateModuleSchema = notEmpty(createModuleSchema);
export const statusSchema = z.object({ status: moduleStatus }).strict();
