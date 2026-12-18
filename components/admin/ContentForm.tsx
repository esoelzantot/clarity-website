"use client";

import { startTransition, useActionState, useEffect, type FormEvent } from "react";
import { saveContentAction, type ActionResult } from "@/app/(admin)/admin/actions";
import { useToast } from "@/components/admin/Toast";
import type { Field } from "@/content/pages";

const idle: ActionResult = { ok: false };

/** Page content and Settings: one labelled box per value, one Save button. */
export function ContentForm({ kind, title, fields, values }: { kind: "pages" | "settings"; title: string; fields: Field[]; values: Record<string, string> }) {
  const toast = useToast();
  const [state, action, pending] = useActionState(saveContentAction.bind(null, kind), idle);
  useEffect(() => {
    if (state.ok) toast(state.message ?? "Saved");
  }, [state, toast]);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  };
  return (
    <>
      <div className="top">
        <h1>{title}</h1>
      </div>
      <form className="card" onSubmit={submit}>
        {fields.map((f) => (
          <label key={f.key}>
            {f.label}
            {f.multiline ? (
              <textarea name={f.key} rows={3} defaultValue={values[f.key] ?? ""} aria-invalid={state.errors?.[f.key] ? true : undefined} />
            ) : (
              <input name={f.key} defaultValue={values[f.key] ?? ""} aria-invalid={state.errors?.[f.key] ? true : undefined} />
            )}
            {f.hint && !state.errors?.[f.key] && <small>{f.hint}</small>}
            {state.errors?.[f.key] && <p className="field-error" role="alert">{state.errors[f.key]}</p>}
          </label>
        ))}
        {state.message && !state.ok && <p className="field-error" role="alert">{state.message}</p>}
        <button className="p" disabled={pending}>{pending ? "Saving…" : "Save changes"}</button>
      </form>
    </>
  );
}
