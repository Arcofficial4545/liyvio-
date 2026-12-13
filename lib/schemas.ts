import { z } from "zod";

/** Shared by client forms (react-hook-form) and route handlers. Messages are user-facing. */
const email = z.string().trim().toLowerCase().email("Enter a valid email address.").max(254);
const locale = z.enum(["en", "ur", "ar"]).default("en");
/** Honeypot: real people never see or fill this field. */
const honeypot = z.string().max(0).optional().or(z.literal(""));

export const waitlistSchema = z.object({
  email,
  source: z.string().trim().max(64).default("unknown"),
  locale,
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120),
  email,
  organisation: z.string().trim().min(2, "Enter your organisation.").max(160),
  websiteType: z.enum(["saas", "store", "university", "other"], { message: "Choose a website type." }),
  language: z.enum(["en", "ur", "ar"]),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters).").max(4000),
  consent: z.literal(true, { message: "Please agree so we can reply to you." }),
  website: honeypot,
  locale,
});

export const studySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120),
  email,
  background: z.enum(["student", "business", "educator", "developer", "other"], { message: "Choose your background." }),
  language: z.enum(["en", "ur", "ar"]),
  consent: z.literal(true, { message: "Consent is required to take part." }),
  website: honeypot,
  locale,
});

export type WaitlistInput = z.input<typeof waitlistSchema>;
export type ContactInput = z.input<typeof contactSchema>;
export type StudyInput = z.input<typeof studySchema>;
