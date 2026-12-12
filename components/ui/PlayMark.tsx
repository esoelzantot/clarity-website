import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * The logo as a play button: a white disc clipped flat on the right, a teal camera body, two film reels
 * on top and a white play triangle inside the body. Pure SVG, so it scales from 46px to 120px.
 */
export function PlayMark({ className }: { className?: string }) {
  const clip = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 120 120" className={cn("block", className)} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={clip}>
          <rect x="0" y="0" width="104" height="120" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <circle cx="60" cy="60" r="58" fill="#fff" />
        {/* camera body + lens */}
        <rect x="20" y="52" width="50" height="40" rx="9" fill="var(--c-brand)" />
        <path d="M70 64 94 53v38L70 80z" fill="var(--c-brand)" />
        {/* reels */}
        <circle cx="38" cy="33" r="10" fill="none" stroke="var(--c-brand)" strokeWidth="6" />
        <circle cx="64" cy="28" r="12" fill="none" stroke="var(--c-brand)" strokeWidth="6" />
        {/* play triangle */}
        <path d="M38 61v22l19-11z" fill="#fff" />
      </g>
    </svg>
  );
}
