"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Side drawer on a native <dialog>: focus is trapped, Esc closes, a click on the dim area closes. */
export function Drawer({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  return (
    <dialog ref={ref} aria-label={label} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current?.close()}>
      {children}
    </dialog>
  );
}
