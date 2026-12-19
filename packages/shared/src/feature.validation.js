import { z } from 'zod';
import { text, date, notEmpty } from './validators.js';

export const featureStatus = z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'BLOCKED']);

export const createFeatureSchema = z
  .object({
    name: text(150),
    description: text(5000),
    status: featureStatus.optional(),
    priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).optional(),
    dueDate: date.nullable().optional(),
    order: z.number().int().min(0).max(1000000).optional(),
  })
  .strict();

export const updateFeatureSchema = notEmpty(createFeatureSchema);
export const statusSchema = z.object({ status: featureStatus }).strict();
