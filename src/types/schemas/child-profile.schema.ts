import { z } from "zod";

export const childProfileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  age: z
    .number()
    .min(1, "Age must be at least 1")
    .max(12, "Age must be at most 12"),
  hairColor: z.string(),
  eyeColor: z.string(),
  gender: z.enum(["boy", "girl"]),
});

export type ChildProfileFormData = z.infer<typeof childProfileSchema>;
