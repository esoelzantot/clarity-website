"use client";

import type { ReactNode } from "react";

/** Plain pill button that scrolls to a section on the same page (smooth unless reduced motion). */
export function ScrollButton({ target, children }: { target: string; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={() =>
        document.getElementById(target)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })
      }
      className="min-h-14 rounded-full border border-line-frame px-8 text-[15px] font-medium transition-colors duration-(--dur-fast) hover:border-accent"
    >
      {children}
    </button>
  );
}
