import { z } from "zod";

/**
 * Contact form validation schema
 * Validates all fields required for the contact form
 */
export const contactFormSchema = z.object({
  fullName: z.string().min(2, "Oh no! We need your magical name to proceed!"),
  email: z
    .string()
    .min(1, "Our owls need an email address to deliver your reply!")
    .email("Whoops! That doesn't look like a proper email address"),
  phoneNumber: z
    .string()
    .min(6, "Our magic mirror needs your phone number to connect!")
    .regex(
      /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/,
      "Hmm, that spell doesn't look right. Please check your phone number!"
    ),
  inquiryType: z.string().min(1, "Please pick what kind of magic you need!"),
  message: z
    .string()
    .min(
      1,
      "Your magical scroll is empty! Please share your thoughts with us!"
    ),
  gdprConsent: z.boolean().refine((val) => val === true, {
    message: "Please allow our wizards to use your information to help you!",
  }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
