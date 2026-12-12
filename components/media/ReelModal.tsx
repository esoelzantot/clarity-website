"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "@/components/motion/SmoothScroll";
import { LensArt } from "./LensArt";

type Props = { open: boolean; onClose: () => void; src?: string; poster?: string };

/** Native <dialog>: focus trap, Esc and backdrop come from the browser. */
export function ReelModal({ open, onClose, src, poster }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      lenis?.stop();
    }
    if (!open && el.open) el.close();
    return () => {
      lenis?.start();
    };
  }, [open, lenis]);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-label="Showreel"
      className="m-0 size-full max-h-none max-w-none bg-transparent p-0 backdrop:bg-canvas/95"
    >
      <div className="grid size-full place-items-center px-(--gutter)">
        <div className="relative aspect-video w-full max-w-(--container-max) overflow-hidden border border-line bg-band">
          {src ? (
            <video src={src} poster={poster} controls autoPlay playsInline className="size-full object-contain" />
          ) : (
            // TODO: REPLACE — no reel file configured yet (content/home.ts → hero.reel).
            <>
              <LensArt className="absolute inset-0 size-full" />
              <p className="absolute inset-x-0 bottom-6 text-center text-small text-body">Showreel coming soon.</p>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="absolute right-(--gutter) top-6 grid size-12 place-items-center border border-line text-heading"
          aria-label="Close showreel"
        >
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true"><path d="M2 2l12 12M14 2 2 14" stroke="currentColor" strokeWidth="1.5" fill="none" /></svg>
        </button>
      </div>
    </dialog>
  );
}
