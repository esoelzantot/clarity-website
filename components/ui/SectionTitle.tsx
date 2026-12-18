import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TopProps = { index: number | string; total?: number; label: string; hidden?: boolean; className?: string };

/** Number, rule and label: "01 / 06 ——— ▪ OUR CLIENTS". */
export function SectionTop({ index, total, label, hidden, className }: TopProps) {
  return (
    <div aria-hidden={hidden || undefined} className={cn("flex items-center gap-[18px]", hidden && "invisible", className)}>
      <span className="font-display text-[15px] font-bold tracking-[0.1em] text-accent">
        {typeof index === "number" ? String(index).padStart(2, "0") : index}
        {total !== undefined && <span className="text-faded"> / {String(total).padStart(2, "0")}</span>}
      </span>
      <span aria-hidden="true" className="h-px flex-1 bg-[linear-gradient(90deg,var(--c-accent),var(--c-line)_35%,var(--c-line))]" />
      <span className="flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.24em] text-soft">
        <span aria-hidden="true" className="size-1.5 bg-accent" />
        {label}
      </span>
    </div>
  );
}

/** Two-line heading: the first line solid, the second outlined in mint. */
export function SectionHeading({ lines, id, className }: { lines: readonly [string, string]; id?: string; className?: string }) {
  return (
    <h2 id={id} className={cn("title-h2", className)}>
      <span className="block">{lines[0]}</span>
      <span className="outline-text block">{lines[1]}</span>
    </h2>
  );
}

type Props = Omit<TopProps, "className"> & {
  lines: readonly [string, string];
  id?: string;
  /** Paragraph, button or controls on the right. */
  aside?: ReactNode;
  /** Keep the space but hide the number row (used where the page already has its own header). */
  hideTop?: boolean;
  className?: string;
};

/** Shared section header. A string `aside` is styled as the intro paragraph. */
export function SectionTitle({ index, total, label, lines, id, aside, hideTop, className }: Props) {
  return (
    <header className={className}>
      <SectionTop index={index} total={total} label={label} hidden={hideTop} />
      <div className="mt-9 flex flex-wrap items-end justify-between gap-8">
        <SectionHeading id={id} lines={lines} />
        {typeof aside === "string" ? <p className="max-w-[380px] text-[17px] leading-[1.65] text-body">{aside}</p> : aside}
      </div>
    </header>
  );
}
