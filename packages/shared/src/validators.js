import { z } from 'zod';

export const text = (max) => z.string().trim().min(1).max(max);

export const date = z
  .union([z.string().date(), z.string().datetime({ offset: true })])
  .transform((value) => new Date(value));

export const url = z
  .string()
  .url()
  .max(2048)
  .refine((value) => /^https?:\/\//i.test(value), 'Only http and https URLs are allowed');

export const notEmpty = (schema) =>
  schema.partial().refine((data) => Object.keys(data).length > 0, 'Provide at least one field');

export const pageQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

const uuid = z.string().uuid('Must be a valid UUID');

export const idParams = z.object({ id: uuid });
export const projectIdParams = z.object({ projectId: uuid });
export const moduleIdParams = z.object({ moduleId: uuid });

export const reorderBody = z
  .object({ ids: z.array(uuid).min(1) })
  .strict()
  .refine((data) => new Set(data.ids).size === data.ids.length, {
    message: 'ids must be unique',
    path: ['ids'],
  });
