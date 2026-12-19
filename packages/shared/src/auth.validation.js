import { z } from 'zod';
import { text } from './validators.js';

const email = z.string().trim().toLowerCase().email().max(254);

export const registerSchema = z
  .object({
    name: text(100),
    email,
    password: z
      .string()
      .min(8)
      .refine((value) => Buffer.byteLength(value) <= 72, 'Password must be at most 72 bytes'),
  })
  .strict();

export const loginSchema = z.object({ email, password: z.string().min(1) }).strict();
