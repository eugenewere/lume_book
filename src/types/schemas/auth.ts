import { z } from "zod";

/**
 * Login form validation schema
 * Contains email (required) and phone (optional) validation rules
 */
export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(6, "Please enter a valid phone number").optional(),
  termsAccepted: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Terms of Service and Privacy Policy",
  }),
  orderUpdatesConsent: z.boolean().optional(),
  promotionalConsent: z.boolean().optional(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

/**
 * Registration form validation schema
 * For future use in registration page
 * Includes email, password, confirmPassword and optional phone number
 */
export const registerSchema = z
  .object({
    email: z.string().email("Please enter a valid email address"),
    phone: z.string().min(6, "Please enter a valid phone number").optional(),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number"
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
