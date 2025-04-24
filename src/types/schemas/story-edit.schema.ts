import { z } from "zod";

export type StoryPageTextEdit = {
  pageNumber: number;
  text: string[];
};

// Schema for a single page text edit
export const storyPageTextSchema = z.object({
  pageNumber: z.number().int().positive(),
  text: z.array(z.string().min(1, "Text cannot be empty")),
});

// Schema for the complete story edit request
export const storyEditSchema = z.object({
  orderId: z.string().min(1, "Order ID is required"),
  storyPages: z.array(storyPageTextSchema),
});

// Types derived from schemas
export type StoryEditRequest = z.infer<typeof storyEditSchema>;
