import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  organization: z.string().trim().max(150, "Business name must be 150 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(255, "Email must be 255 characters or fewer."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number must be 30 characters or fewer.")
    .refine(
      (value) => !value || /^[+\d\s().-]+$/.test(value),
      "Please enter a valid phone number.",
    ),
  service: z.string().max(80),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more about your requirements.")
    .max(2000, "Message must be 2,000 characters or fewer."),
});
