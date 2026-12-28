
import { z } from "zod";

export const demoFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(80, "Name must not exceed 80 characters."),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),

  password: z
    .string()
    .min(12, "Use at least 12 characters.")
    .max(128, "Password must not exceed 128 characters."),

  interest: z.enum([
    "web-development",
    "artificial-intelligence",
    "software-engineering",
  ]),

  experience: z.enum([
    "beginner",
    "intermediate",
    "advanced",
  ]),

  bio: z
    .string()
    .max(200, "Biography must not exceed 200 characters."),

  notifications: z.boolean(),

  acceptedTerms: z
    .boolean()
    .refine(
      (value) => value,
      "Please accept the demonstration terms.",
    ),
});

export type DemoFormValues =
  z.infer<typeof demoFormSchema>;
