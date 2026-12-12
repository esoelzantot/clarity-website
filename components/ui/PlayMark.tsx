import { cn } from "@/lib/cn";

/** The logo as a play button: white "C" disc, teal camera with two reels, white play triangle. */
export function PlayMark({ className }: { className?: string }) {
  return (
    <svg viewBox="208 190 384 420" className={cn("block", className)} aria-hidden="true" focusable="false">
      <path d="M588 287A205 205 0 1 0 588 513Z" fill="#fff" />
      <rect x="305" y="350" width="210" height="150" rx="22" fill="var(--c-brand)" />
      <polygon points="515,388 588,352 588,498 515,462" fill="var(--c-brand)" />
      <circle cx="350" cy="305" r="42" fill="var(--c-brand)" />
      <circle cx="350" cy="305" r="24" fill="#fff" />
      <circle cx="452" cy="285" r="57" fill="var(--c-brand)" />
      <circle cx="452" cy="285" r="37" fill="#fff" />
      <polygon points="388,392 388,458 446,425" fill="#fff" />
    </svg>
  );
}
