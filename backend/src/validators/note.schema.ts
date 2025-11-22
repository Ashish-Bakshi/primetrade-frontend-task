import { z } from "zod";

export const createNoteSchema = z.object({
  body: z.object({
    title: z.string().min(1, "Title required"),
    content: z.string().min(1, "Content required"),
  }),
});

export const updateNoteSchema = z.object({
  body: z.object({
    title: z.string().optional(),
    content: z.string().optional(),
  }),
});
