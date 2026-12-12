"use server";

import { headers } from "next/headers";
import { site } from "@/content/site";
import { inquirySchema, type InquiryField, type InquiryState, type InquiryValues } from "@/lib/inquiry";

// Per-instance, in-memory throttle: 5 submissions per IP per 10 minutes.
// TODO: REPLACE with a shared store (Vercel KV / Upstash) or Vercel Firewall rate limiting when running multiple instances.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;

function throttled(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

const text = (data: FormData, key: string) => String(data.get(key) ?? "");

export async function sendInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const values: InquiryValues = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    message: text(formData, "message"),
  };

  // Honeypot filled: report success so bots learn nothing.
  if (text(formData, "website")) return { status: "success" };

  const parsed = inquirySchema.safeParse({ ...values, website: "" });
  if (!parsed.success) {
    const errors: Partial<Record<InquiryField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as InquiryField | undefined;
      if (field && !errors[field]) errors[field] = issue.message;
    }
    return { status: "error", errors, values };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (throttled(ip)) {
    return { status: "error", message: "Too many messages from this connection. Try again in a few minutes.", values };
  }

  const { name, email, message } = parsed.data;
  const key = process.env.RESEND_API_KEY;

  if (!key) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[inquiry] RESEND_API_KEY is not set, so nothing was emailed. Received from:", name);
      return { status: "success" };
    }
    return { status: "error", message: `The form isn't connected yet. Email us at ${site.email}.`, values };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM_EMAIL ?? "Clarity website <onboarding@resend.dev>",
      to: [process.env.INQUIRY_TO_EMAIL ?? site.email],
      reply_to: email,
      subject: `New inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    return { status: "error", message: `We couldn't send that. Try again, or email us at ${site.email}.`, values };
  }
  return { status: "success" };
}
