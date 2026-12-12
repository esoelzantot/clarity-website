import { z } from "zod";

export const serviceOptions = ["Photography", "Videography", "Editing and post", "Commercial content", "Not sure yet"] as const;

export const budgetOptions = [
  { value: "Small project", hint: "One shoot or a single deliverable", level: 1 },
  { value: "Medium project", hint: "A few deliverables", level: 2 },
  { value: "Large campaign", hint: "Multi-day or multi-platform", level: 3 },
  { value: "Not sure yet", hint: "We will suggest a range", level: 0 },
] as const;

const optional = (max: number) => z.string().trim().max(max, `Keep it under ${max} characters.`);

export const inquirySchema = z.object({
  // No line breaks: the name goes into the email subject.
  name: z.string().trim().min(2, "Enter your name.").max(100, "Keep it under 100 characters.").regex(/^[^\r\n]*$/, "Enter your name on one line."),
  email: z.email("Enter a valid email address."),
  phone: optional(40),
  company: optional(120),
  services: z.array(z.enum(serviceOptions)),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters).").max(2000, "Keep it under 2000 characters."),
  budget: z.union([z.literal(""), z.enum(budgetOptions.map((o) => o.value))]),
});

export type Inquiry = z.infer<typeof inquirySchema>;
export type InquiryField = "name" | "email" | "phone" | "company" | "message";
export type InquiryValues = { name: string; email: string; phone: string; company: string; services: string[]; message: string; budget: string };

export type InquiryState =
  | { status: "idle" }
  | { status: "success" }
  /** No mail service configured: hand the ready-made brief back so the visitor can send it. */
  | { status: "manual"; brief: string; values: InquiryValues }
  | { status: "error"; message?: string; errors?: Partial<Record<InquiryField, string>>; values: InquiryValues };
