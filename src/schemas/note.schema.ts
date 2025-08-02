import { z } from "zod";

export const noteSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(2),
  content: z.string().nullable(), // optional for request but for validation = nullable
  createdAt: z.date(),
  updatedAt: z.date(),
});

// param
export const noteIdParamSchema = z.object({
  id: z.string().uuid(),
});

// post req
export const createNoteSchema = z.object({
  title: z.string().min(2),
  content: z.string().optional(), // optional cuz prisma model
});

// update req
export const updateNoteSchema = z
  .object({
    title: z.string().optional(),
    content: z.string().optional(),
  })
  .refine((val) => Object.keys(val).length > 0);
