import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be under 100 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Name contains invalid characters"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(254, "Email must be under 254 characters"),
  phone: z
    .string()
    .min(7, "Phone number must be at least 7 digits")
    .max(20, "Phone number must be under 20 characters")
    .regex(
      /^[+]?[\d\s()-]+$/,
      "Phone number can only contain digits, spaces, +, (), and -"
    ),
  message: z
    .string()
    .max(2000, "Message must be under 2000 characters")
    .optional()
    .default(""),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
