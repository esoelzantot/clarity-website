"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The dashboard's one modal, on a native <dialog>: focus is trapped, Esc closes, a click on the dim area closes,
 * and the page behind does not scroll. The striped bar and the close button stay put; only `.dlg-body` scrolls.
 */
export function Drawer({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    const page = document.documentElement;
    const before = page.style.overflow;
    page.style.overflow = "hidden";
    return () => {
      page.style.overflow = before;
    };
  }, []);
  return (
    <dialog ref={ref} aria-label={label} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current?.close()}>
      <div className="dlg-body">{children}</div>
      {/* After the body so the first focus lands on the first field; it sits in the top corner. */}
      <button type="button" className="x" aria-label="Close" onClick={() => ref.current?.close()}>
        ✕
      </button>
    </dialog>
  );
}
