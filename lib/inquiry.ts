import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  email: z.email("Enter a valid email address."),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters).").max(2000, "Keep it under 2000 characters."),
  /** Honeypot. Real people never see or fill it. */
  website: z.string().max(0),
});

export type InquiryField = "name" | "email" | "message";

export type InquiryValues = { name: string; email: string; message: string };

export type InquiryState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message?: string; errors?: Partial<Record<InquiryField, string>>; values: InquiryValues };
