"use client";

import { useActionState, type ReactNode } from "react";
import { sendInquiry } from "@/app/actions/inquiry";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { InquiryField, InquiryState } from "@/lib/inquiry";

const idle: InquiryState = { status: "idle" };

const control =
  "w-full rounded-tile bg-field px-4 py-3.5 text-body text-heading placeholder:text-placeholder " +
  "border border-transparent transition-colors duration-(--dur-fast) focus:border-accent focus:outline-none aria-[invalid=true]:border-danger";

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-small font-medium text-heading">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-small text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

/** Validates on the server (Zod) and keeps what you typed if something is wrong. */
export function ContactForm() {
  const [state, action, pending] = useActionState(sendInquiry, idle);
  const values = state.status === "error" ? state.values : undefined;
  const errors: Partial<Record<InquiryField, string>> = state.status === "error" ? (state.errors ?? {}) : {};
  const invalid = (f: InquiryField) => (errors[f] ? true : undefined);
  const described = (f: InquiryField) => (errors[f] ? `${f}-error` : undefined);

  if (state.status === "success") {
    return (
      <div className="flex min-h-80 flex-col items-start justify-center" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-accent text-on-accent">
          <Icon name="check" className="size-7" />
        </span>
        <h3 className="mt-6 font-display text-h2 text-heading">Message sent</h3>
        <p className="mt-3 max-w-[34ch] text-body">Thanks. We&apos;ll reply by email, usually within a working day.</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="grid gap-5">
      {/* Honeypot: hidden from people and assistive tech, bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <Field id="name" label="Full name" error={errors.name}>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          defaultValue={values?.name}
          aria-invalid={invalid("name")}
          aria-describedby={described("name")}
          className={control}
        />
      </Field>

      <Field id="email" label="Email address" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@company.com"
          defaultValue={values?.email}
          aria-invalid={invalid("email")}
          aria-describedby={described("email")}
          className={control}
        />
      </Field>

      <Field id="message" label="Message" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          autoComplete="off"
          placeholder="What are you making, and when do you need it?"
          defaultValue={values?.message}
          aria-invalid={invalid("message")}
          aria-describedby={described("message")}
          className={`${control} resize-y`}
        />
      </Field>

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-tile border border-danger/50 px-4 py-3 text-small text-danger">
          {state.message}
        </p>
      )}

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
