import { z } from 'zod';
import { text, notEmpty } from './validators.js';

export const createNoteSchema = z
  .object({
    title: text(200),
    content: text(50000),
    noteType: z.enum(['IMPLEMENTATION', 'BUG', 'TECHNICAL_DECISION', 'TODO', 'GENERAL']).optional(),
  })
  .strict();

export const updateNoteSchema = notEmpty(createNoteSchema);
