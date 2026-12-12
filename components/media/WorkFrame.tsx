import Image from "next/image";
import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";
import { PlayMark } from "@/components/ui/PlayMark";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";

const corners = [
  "left-3 top-3 border-l-2 border-t-2",
  "right-3 top-3 border-r-2 border-t-2",
  "left-3 bottom-3 border-l-2 border-b-2",
  "right-3 bottom-3 border-r-2 border-b-2",
] as const;

const ticks = ["left-1/2 top-3 h-2.5 w-px", "left-1/2 bottom-3 h-2.5 w-px", "left-3 top-1/2 h-px w-2.5", "right-3 top-1/2 h-px w-2.5"] as const;

const label = "absolute z-[2] text-[11px] font-medium leading-none tracking-[0.16em] text-soft";

type Props = { project: Project; index: number; total: number; large?: boolean; className?: string };

/** A work tile: the "viewfinder" frame with its details underneath. The whole tile asks about a similar job. */
export function WorkFrame({ project, index, total, large = false, className }: Props) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <Link href="/#contact" className={cn("group block", className)}>
      <div className={cn("frame max-md:h-[242px]", large ? "h-[482px]" : "h-[212px]")}>
        {project.image && (
          <Image src={project.image} alt={`${project.title} for ${project.client}`} fill sizes={large ? "(min-width: 960px) 776px, 100vw" : "(min-width: 960px) 376px, 100vw"} className="object-cover" />
        )}
        {corners.map((c) => (
          <span key={c} aria-hidden="true" className={cn("corner", c)} />
        ))}
        {ticks.map((c) => (
          <span key={c} aria-hidden="true" className={cn("absolute bg-heading/50", c)} />
        ))}
        <span className="tag tag-square absolute left-[34px] top-8 z-[2]">{project.category}</span>
        <span className={cn(label, "right-[34px] top-[38px]")}>
          {pad(index)} / {pad(total)}
        </span>
        <span className={cn(label, "bottom-9 left-[34px]")}>{project.format}</span>
        <span className={cn(label, "bottom-9 right-[34px]")}>{project.year}</span>
        <span aria-hidden="true" className="absolute inset-0 z-[2] grid place-items-center">
          {large ? <PlayMark className="size-[120px]" /> : <LogoMark className="w-[50px]" sizes="50px" />}
        </span>
      </div>

      <div className={cn("flex items-baseline justify-between gap-4", large ? "mt-[22px]" : "mt-[18px]")}>
        <h3 className={cn("font-display font-bold", large ? "text-[30px]" : "text-[22px]")}>{project.title}</h3>
        <span className="text-small text-body">{project.year}</span>
      </div>
      {large && project.summary && <p className="mt-2 leading-[1.6] text-body">{project.summary}</p>}
      <dl className="mt-4 grid grid-cols-[1fr_1.5fr] gap-4 border-t border-line pt-3 text-small leading-normal">
        {[
          ["Client", project.client],
          ["Delivered", project.delivered],
        ].map(([term, value]) => (
          <div key={term}>
            <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {large && (
        <span className="mt-[18px] inline-flex items-center gap-3 text-small font-medium text-accent">
          Ask about a film like this
          <span aria-hidden="true" className="h-px w-10 origin-left bg-current transition-transform duration-(--dur-fast) group-hover:scale-x-[1.8]" />
        </span>
      )}
    </Link>
  );
}
