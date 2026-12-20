"use client";

import { useEffect, useRef, type FormEventHandler, type ReactNode } from "react";

type Props = {
  /** Accessible name and the heading in the fixed header. */
  title: string;
  /** Text direction of the heading, for names typed in Arabic. */
  titleDir?: "auto" | "ltr" | "rtl";
  subtitle?: ReactNode;
  onClose: () => void;
  /** Action buttons in the fixed footer. */
  footer: ReactNode;
  /** Wraps header, body and footer in a <form> so the footer's submit button works. */
  onSubmit?: FormEventHandler<HTMLFormElement>;
  children: ReactNode;
};

/**
 * The dashboard's one modal, on a native <dialog>: focus is trapped and goes back to the button that opened it,
 * Esc and a click on the backdrop close it, and the page behind does not scroll.
 * Fixed header (title), scrolling body, fixed footer (actions). Only the body scrolls.
 */
export function Modal({ title, titleDir, subtitle, onClose, footer, onSubmit, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const trigger = document.activeElement as HTMLElement | null;
    if (dialog && !dialog.open) dialog.showModal();
    const page = document.documentElement;
    const before = page.style.overflow;
    page.style.overflow = "hidden";
    return () => {
      page.style.overflow = before;
      // Closing through dialog.close() already returns focus; this covers a save or delete that unmounts the modal.
      if (trigger && document.contains(trigger)) trigger.focus();
    };
  }, []);

  const parts = (
    <>
      <div className="mhead">
        <h2 dir={titleDir}>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="mbody">{children}</div>
      <div className="mfoot">{footer}</div>
    </>
  );

  return (
    <dialog ref={ref} aria-label={title} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current?.close()}>
      {onSubmit ? (
        <form className="mwrap" onSubmit={onSubmit}>
          {parts}
        </form>
      ) : (
        <div className="mwrap">{parts}</div>
      )}
      {/* After the content so the first focus lands on the first field; it sits in the top corner. */}
      <button type="button" className="x" aria-label="Close" onClick={() => ref.current?.close()}>
        ✕
      </button>
    </dialog>
  );
}
