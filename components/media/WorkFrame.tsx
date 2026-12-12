import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";
import { PlayMark } from "@/components/ui/PlayMark";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";

const bracket = [
  "start-3 top-3 origin-top-left border-s-2 border-t-2",
  "end-3 top-3 origin-top-right border-e-2 border-t-2",
  "start-3 bottom-3 origin-bottom-left border-s-2 border-b-2",
  "end-3 bottom-3 origin-bottom-right border-e-2 border-b-2",
] as const;

const tick = [
  "start-1/2 top-0 h-2 w-px -translate-x-1/2",
  "start-1/2 bottom-0 h-2 w-px -translate-x-1/2",
  "start-0 top-1/2 h-px w-2 -translate-y-1/2",
  "end-0 top-1/2 h-px w-2 -translate-y-1/2",
] as const;

type Props = { project: Project; index: number; total: number; large?: boolean; className?: string };

/**
 * A work "frame": sharp rectangle, outer border, inset matte line, corner brackets, edge ticks, four
 * corner labels and a centred mark. Hover turns the border and brackets mint and grows the brackets
 * (scale, so only transform animates). Details sit below the frame, not inside a box.
 */
export function WorkFrame({ project, index, total, large = false, className }: Props) {
  const n = String(index).padStart(2, "0");
  const t = String(total).padStart(2, "0");
  return (
    <article className={cn("group flex flex-col", className)}>
      <Link
        href={`/work/${project.slug}`}
        aria-label={`${project.title}, ${project.client}`}
        className={cn(
          "relative block overflow-hidden border border-line-frame transition-colors duration-(--dur-base) group-hover:border-accent",
          large ? "min-h-[480px] flex-1" : "h-[210px]",
        )}
        style={{ background: "var(--g-frame)" }}
      >
        {/* Matte line, inset 12px */}
        <span aria-hidden="true" className="absolute inset-3 border border-line-frame/60" />
        {bracket.map((c, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={cn(
              "absolute size-[22px] border-white/85 transition-[transform,border-color] duration-(--dur-base) ease-expo group-hover:scale-[1.4545] group-hover:border-accent",
              c,
            )}
          />
        ))}
        {tick.map((c, i) => (
          <span key={i} aria-hidden="true" className={cn("absolute bg-white/50", c)} />
        ))}

        <span className="absolute start-6 top-6 border border-line-frame bg-canvas/60 px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-heading">
          {project.category}
        </span>
        <span className="absolute end-6 top-6 text-[0.6875rem] font-medium tracking-[0.14em] text-nav tabular-nums">
          {n} / {t}
        </span>
        <span className="absolute bottom-6 start-6 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-nav">{project.format}</span>
        <span className="absolute bottom-6 end-6 text-[0.6875rem] font-medium tracking-[0.14em] text-nav tabular-nums">{project.year}</span>

        <span className="absolute inset-0 grid place-items-center">
          {large ? <PlayMark className="size-[120px]" /> : <LogoMark className="w-12 opacity-90" sizes="48px" />}
        </span>
      </Link>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-h3 text-heading">{project.title}</h3>
          <span className="text-small text-muted tabular-nums">{project.year}</span>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-line pt-4">
          <div>
            <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-muted">Client</dt>
            <dd className="mt-1 text-small text-heading">{project.client}</dd>
          </div>
          <div>
            <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-muted">Delivered</dt>
            <dd className="mt-1 text-small text-heading">{project.delivered}</dd>
          </div>
        </dl>
        <Link
          href={`/work/${project.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="mt-5 inline-flex items-center gap-3 text-small font-medium text-accent"
        >
          View project
          <span className="h-px w-6 bg-current transition-transform duration-(--dur-base) ease-expo origin-left group-hover:scale-x-[2.2]" />
        </Link>
      </div>
    </article>
  );
}
