import { z } from 'zod';

// These mirror the backend rules. Empty optional inputs are sent as null.
const text = (label, max) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} is too long`);

const optionalUrl = z
  .string()
  .trim()
  .max(2048)
  .refine((v) => v === '' || (/^https?:\/\/\S+$/i.test(v) && URL.canParse(v)), 'Enter a valid http(s) URL')
  .transform((v) => v || null);

const optionalDate = z.string().transform((v) => v || null);

const email = z.string().trim().min(1, 'Email is required').email('Enter a valid email');

export const loginSchema = z.object({ email, password: z.string().min(1, 'Password is required') });

export const registerSchema = z.object({
  name: text('Name', 100),
  email,
  password: z
    .string()
    .min(8, 'Use at least 8 characters')
    .refine((v) => new TextEncoder().encode(v).length <= 72, 'Password is too long'),
});

export const projectSchema = z
  .object({
    name: text('Name', 150),
    description: text('Description', 5000),
    technologies: z.array(z.string().min(1).max(50)).max(50),
    githubUrl: optionalUrl,
    liveUrl: optionalUrl,
    startDate: optionalDate,
    targetDate: optionalDate,
    status: z.string(),
  })
  .refine((v) => !v.startDate || !v.targetDate || v.targetDate >= v.startDate, {
    message: 'Target date cannot be before the start date',
    path: ['targetDate'],
  });

export const moduleSchema = z.object({
  name: text('Name', 150),
  description: text('Description', 5000),
  status: z.string(),
  startDate: optionalDate,
  order: z
    .string()
    .refine((v) => v === '' || (/^\d+$/.test(v) && Number(v) <= 1000000), 'Enter a whole number')
    .transform((v) => (v === '' ? undefined : Number(v))),
});

export const featureSchema = z.object({
  name: text('Name', 150),
  description: text('Description', 5000),
  status: z.string(),
  priority: z.string(),
  dueDate: optionalDate,
});

export const noteSchema = z.object({
  title: text('Title', 200),
  content: text('Content', 50000),
  noteType: z.string(),
});
