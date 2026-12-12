import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  /** "03 / 05" */
  index: string;
  /** Uppercase label beside the line. */
  label: string;
  /** Two lines: the first solid white, the second outlined in mint. */
  lines: readonly [string, string];
  /** Optional muted paragraph or button on the right. */
  aside?: ReactNode;
  id?: string;
  /** "sm" is a compact title for supporting sections such as the brands slider. */
  size?: "md" | "sm";
  className?: string;
};

/** Shared section header: number, rule and label on top, then a huge two-line title. Always left aligned. */
export function SectionTitle({ index, label, lines, aside, id, size = "md", className }: Props) {
  return (
    <header className={cn("grid", size === "sm" ? "gap-5" : "gap-8", className)}>
      <div className="flex items-center gap-4 text-label uppercase">
        <span className="font-display text-accent tabular-nums">{index}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-accent to-line" />
        <span className="flex items-center gap-2 text-nav">
          <span aria-hidden="true" className="size-1.5 bg-accent" />
          {label}
        </span>
      </div>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <h2 id={id} className={cn("font-display text-heading", size === "sm" ? "text-h3 sm:text-[2.25rem] sm:leading-[1.1]" : "text-h2")}>
          <span className="block">{lines[0]}</span>
          <span className="outline-text block">{lines[1]}</span>
        </h2>
        {aside && <div className="max-w-[34ch] text-body md:pb-2">{aside}</div>}
      </div>
    </header>
  );
}
