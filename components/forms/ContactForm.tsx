"use client";

import { useActionState, useState } from "react";
import { sendInquiry } from "@/app/actions/inquiry";
import { BudgetDropdown } from "@/components/forms/BudgetDropdown";
import { FormField } from "@/components/forms/FormField";
import { Icon } from "@/components/ui/Icon";
import { LogoButton } from "@/components/ui/LogoButton";
import { serviceOptions, type InquiryField, type InquiryState } from "@/lib/inquiry";

const idle: InquiryState = { status: "idle" };

function Step({ n, id, children }: { n: string; id?: string; children: string }) {
  return (
    <p id={id} className="mt-1.5 flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.18em] text-soft">
      <b className="font-display text-[14px] font-bold tracking-[0.08em] text-accent">{n}</b>
      {children}
      <span aria-hidden="true" className="h-px flex-1 bg-line-brief" />
    </p>
  );
}

const small = "inline-block rounded-full border border-line-frame px-4 py-2.5 text-small font-medium text-accent hover:border-accent";

/** Shown when no mail service is configured (or it failed): the brief, ready to send by hand. */
function ManualSend({ brief, email }: { brief: string; email: string }) {
  const [copy, setCopy] = useState("Copy brief");
  return (
    <div role="status" className="text-small leading-[1.6] text-soft">
      <p>Your brief is ready. It is not sent yet: send it from your email app, or copy it and email {email}.</p>
      <p className="my-3 flex flex-wrap gap-2">
        <a className={small} href={`mailto:${email}?subject=${encodeURIComponent("New project brief")}&body=${encodeURIComponent(brief)}`}>
          Open email app
        </a>
        <button
          type="button"
          className={small}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(brief);
              setCopy("Copied");
            } catch {
              setCopy("Select the text and copy it");
            }
          }}
        >
          {copy}
        </button>
      </p>
      <textarea readOnly aria-label="Your brief" value={brief} className="h-28 w-full rounded-[12px] bg-(--c-input) p-3" />
    </div>
  );
}

/** The "new project brief". Validates on the server and keeps what you typed if something is wrong. */
export function ContactForm({ email, submitLabel = "Send brief" }: { email: string; submitLabel?: string }) {
  const [state, action, pending] = useActionState(sendInquiry, idle);
  const values = state.status === "error" || state.status === "manual" ? state.values : undefined;
  const errors: Partial<Record<InquiryField, string>> = state.status === "error" ? (state.errors ?? {}) : {};

  if (state.status === "success") {
    return (
      <div role="status" className="flex min-h-80 flex-col items-start justify-center">
        <span className="grid size-14 place-items-center rounded-full bg-accent text-ink">
          <Icon name="check" className="size-7" />
        </span>
        <h3 className="mt-6 font-display text-[34px] font-bold">Brief sent</h3>
        <p className="mt-3 max-w-[34ch] text-body">Thanks. We&apos;ll reply by email, usually within a working day.</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-[22px]">
      {/* Honeypot: hidden from people and assistive tech, bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="flex items-center justify-between">
        <h3 className="font-display text-[24px] font-bold tracking-[-0.01em]">New project brief</h3>
        <span aria-hidden="true" className="flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-soft">
          <i className="rec-dot size-2 rounded-full bg-accent" />
          REC
        </span>
      </div>

      <Step n="01">About you</Step>
      <div className="grid gap-3.5 md:grid-cols-2">
        <FormField name="name" label="Name" required icon="user" autoComplete="name" defaultValue={values?.name} error={errors.name} />
        <FormField name="email" label="Email" required icon="mail" type="email" inputMode="email" autoComplete="email" defaultValue={values?.email} error={errors.email} />
        <FormField name="phone" label="Phone (optional)" icon="phone" type="tel" autoComplete="tel" defaultValue={values?.phone} error={errors.phone} />
        <FormField name="company" label="Company (optional)" icon="building" autoComplete="organization" defaultValue={values?.company} error={errors.company} />
      </div>

      <Step n="02" id="need-label">What do you need?</Step>
      <div role="group" aria-labelledby="need-label" className="flex flex-wrap gap-2.5">
        {serviceOptions.map((s) => (
          <label key={s} className="chip relative">
            <input type="checkbox" name="service" value={s} defaultChecked={values?.services.includes(s)} className="absolute size-px opacity-0" />
            <span>{s === "Editing and post" ? "Editing & post" : s}</span>
          </label>
        ))}
      </div>

      <Step n="03">Tell us about it</Step>
      <FormField name="message" label="Tell us about the project, timing and budget range." required multiline defaultValue={values?.message} error={errors.message} />
      <BudgetDropdown defaultValue={values?.budget} />

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-[16px] border border-danger/50 px-4 py-3 text-small text-danger">
          {state.message}
        </p>
      )}

      <div className="mt-1 flex flex-wrap items-center justify-between gap-5">
        <LogoButton type="submit" variant="primary" disabled={pending}>
          {pending ? "Sending…" : submitLabel}
        </LogoButton>
        <span className="text-[13px] text-soft">
          <b className="text-accent">*</b> Required fields
        </span>
      </div>

      {state.status === "manual" && <ManualSend key={state.brief} brief={state.brief} email={email} />}
    </form>
  );
}
