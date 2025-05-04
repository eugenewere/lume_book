import { z } from "zod";

export const childProfileSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .transform((name) => name.charAt(0).toUpperCase() + name.slice(1)),
  age: z
    .number()
    .min(1, "Age must be at least 1")
    .max(12, "Age must be at most 12"),
  hairColor: z.string().min(1, "Hair color is required"),
  hairStyle: z.string().min(1, "Hair style is required"),
  eyeColor: z.string().min(1, "Eye color is required"),
  skinTone: z.string().min(1, "Skin tone is required"),
  gender: z.enum(["boy", "girl"], {
    errorMap: () => ({ message: "Gender is required" }),
  }),
});

export type ChildProfileFormData = z.infer<typeof childProfileSchema>;
