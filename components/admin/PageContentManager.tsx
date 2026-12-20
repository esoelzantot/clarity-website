"use client";

import { startTransition, useActionState, useEffect, useState, useSyncExternalStore, useTransition, type FormEvent } from "react";
import { resetPageContentAction, savePageContentAction, type ActionResult } from "@/app/(admin)/admin/actions";
import { useToast } from "@/components/admin/Toast";
import { contentPages, type ContentPage } from "@/content/page-content";
import { adminIcons } from "@/lib/admin-icons";

const idle: ActionResult = { ok: false };
const STORE = "clarity-admin-open-pages";

function PageCard({ page, values, open, onToggle }: { page: ContentPage; values: Record<string, string>; open: boolean; onToggle: (open: boolean) => void }) {
  const toast = useToast();
  const [state, action, pending] = useActionState(savePageContentAction.bind(null, page.id), idle);
  const [sure, setSure] = useState(false);
  const [resetting, startReset] = useTransition();
  const fieldCount = page.sections.reduce((n, s) => n + s.fields.length, 0);

  useEffect(() => {
    if (state.ok) toast(state.message ?? "Saved");
  }, [state, toast]);

  // Not <form action>: React would clear the fields after a failed save and the typing would be lost.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  };
  const reset = () => {
    if (!sure) return setSure(true);
    setSure(false);
    startReset(async () => toast((await resetPageContentAction(page.id)).message ?? "Reset"));
  };
  // The fields are uncontrolled; a new key shows the values the server now holds (after a reset, for example).
  const formKey = page.sections.flatMap((s) => s.fields.map((f) => values[f.key])).join("\u0001");

  return (
    <details className="acc" open={open} onToggle={(e) => onToggle(e.currentTarget.open)}>
      <summary>
        <span className="ai">
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
            <path d={adminIcons[page.icon]} />
          </svg>
        </span>
        <span className="at">
          <b>{page.name}</b>
          <small>
            {page.sections.length} sections · {fieldCount} fields
          </small>
        </span>
        <em />
      </summary>
      <form key={formKey} onSubmit={submit}>
        {page.sections.map((section) => (
          <fieldset key={section.title}>
            <legend>{section.title}</legend>
            <div className="mgrid wide">
              {section.fields.map((f) => (
                <label key={f.key} className={f.multiline ? "full" : undefined}>
                  {f.label}
                  {f.multiline ? (
                    <textarea name={f.key} rows={Math.min(5, Math.max(2, (values[f.key] ?? "").split("\n").length))} defaultValue={values[f.key] ?? ""} maxLength={f.max} aria-invalid={state.errors?.[f.key] ? true : undefined} />
                  ) : (
                    <input name={f.key} defaultValue={values[f.key] ?? ""} maxLength={f.max} aria-invalid={state.errors?.[f.key] ? true : undefined} />
                  )}
                  {state.errors?.[f.key] && <p className="field-error" role="alert">{state.errors[f.key]}</p>}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        {state.message && !state.ok && <p className="field-error" role="alert">{state.message}</p>}
        <div className="act">
          <button className="p" disabled={pending}>{pending ? "Saving…" : `Save ${page.name}`}</button>
          <button type="button" onClick={reset} onBlur={() => setSure(false)} disabled={resetting}>
            {sure ? "Click again to reset" : "Reset to defaults"}
          </button>
        </div>
      </form>
    </details>
  );
}

// Which cards are open lives in sessionStorage, so it survives a refresh and a visit to another dashboard page.
let memory = "[]";
const listeners = new Set<() => void>();
const readOpen = () => {
  try {
    return sessionStorage.getItem(STORE) ?? memory;
  } catch {
    return memory;
  }
};
const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => void listeners.delete(notify);
};
const writeOpen = (ids: string[]) => {
  memory = JSON.stringify(ids);
  try {
    sessionStorage.setItem(STORE, memory);
  } catch {}
  listeners.forEach((notify) => notify());
};

/** One collapsed card per page; each opens to every text of that page. Open cards are remembered while you edit. */
export function PageContentManager({ values }: { values: Record<string, string> }) {
  const saved = useSyncExternalStore(subscribe, readOpen, () => "[]");
  const open = (JSON.parse(saved) as unknown[]).filter((x): x is string => typeof x === "string");
  const toggle = (id: string, isOpen: boolean) => writeOpen(isOpen ? [...new Set([...open, id])] : open.filter((x) => x !== id));

  return (
    <>
      <div className="top">
        <div>
          <h1>Page content</h1>
          <p>Edit the text of every page. Open a page to see all its sections. An empty field shows its default.</p>
        </div>
      </div>
      <div className="accs">
        {contentPages.map((page) => (
          <PageCard key={page.id} page={page} values={values} open={open.includes(page.id)} onToggle={(isOpen) => open.includes(page.id) !== isOpen && toggle(page.id, isOpen)} />
        ))}
      </div>
    </>
  );
}
