"use server";

import { briefEmail } from "@/lib/brief-email";
import { firebaseReady } from "@/lib/firebase/admin";
import { allow, clientIp } from "@/lib/rate-limit";
import { inquirySchema, type InquiryField, type InquiryState, type InquiryValues } from "@/lib/inquiry";
import { getSettings } from "@/lib/data";
import { createMessage } from "@/lib/store";

const text = (data: FormData, key: string) => String(data.get(key) ?? "");

/**
 * The project brief. It is saved to the dashboard first (so it can never be lost), then emailed to the studio
 * as a notification when a mail service is configured. Without Firebase it falls back to a ready-made email.
 */
export async function sendInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const values: InquiryValues = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    phone: text(formData, "phone"),
    company: text(formData, "company"),
    services: formData.getAll("service").map(String),
    message: text(formData, "message"),
    budget: text(formData, "budget"),
  };

  // Honeypot filled: report success so bots learn nothing.
  if (text(formData, "website")) return { status: "success" };

  const parsed = inquirySchema.safeParse(values);
  if (!parsed.success) {
    const errors: Partial<Record<InquiryField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as InquiryField | undefined;
      if (field && !errors[field]) errors[field] = issue.message;
    }
    return { status: "error", errors, values };
  }

  if (!(await allow(`contact:${await clientIp()}`, 5, 10 * 60_000))) {
    return { status: "error", message: "Too many messages from this connection. Try again in a few minutes.", values };
  }

  const brief = parsed.data;
  const email = briefEmail(brief);
  const settings = await getSettings();
  let saved = false;

  if (firebaseReady()) {
    try {
      await createMessage({ name: brief.name, email: brief.email, phone: brief.phone, company: brief.company, services: brief.services, budget: brief.budget, message: brief.message });
      saved = true;
    } catch (error) {
      console.error("[inquiry] could not save the message", error);
    }
  }

  let emailed = false;
  const key = process.env.RESEND_API_KEY;
  if (key) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.INQUIRY_FROM_EMAIL ?? "Clarity website <onboarding@resend.dev>",
          to: [process.env.INQUIRY_TO_EMAIL ?? settings.contactEmail],
          reply_to: brief.email,
          ...email,
        }),
        signal: AbortSignal.timeout(10_000),
      });
      emailed = res.ok;
      if (!res.ok) console.error("[inquiry] Resend rejected the message:", res.status);
    } catch (error) {
      console.error("[inquiry] Resend could not be reached:", error);
    }
  }

  // Saved or emailed: the studio has it. Otherwise hand the visitor a brief to send themselves.
  return saved || emailed ? { status: "success" } : { status: "manual", brief: email.text, values };
}
