"use server";

import { headers } from "next/headers";
import { site } from "@/content/site";
import { briefEmail } from "@/lib/brief-email";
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

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (throttled(ip)) {
    return { status: "error", message: "Too many messages from this connection. Try again in a few minutes.", values };
  }

  const email = briefEmail(parsed.data);
  const key = process.env.RESEND_API_KEY;
  // Without a mail service nothing can be sent from here, so never pretend it was.
  if (!key) return { status: "manual", brief: email.text, values };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.INQUIRY_FROM_EMAIL ?? "Clarity website <onboarding@resend.dev>",
        to: [process.env.INQUIRY_TO_EMAIL ?? site.email],
        reply_to: parsed.data.email,
        ...email,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return { status: "success" };
    console.error("[inquiry] Resend rejected the message:", res.status);
  } catch (error) {
    console.error("[inquiry] Resend could not be reached:", error);
  }
  return { status: "manual", brief: email.text, values };
}
