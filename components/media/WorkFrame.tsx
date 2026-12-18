import Link from "next/link";
import { ViewFrame, frameLabel } from "@/components/media/ViewFrame";
import { LogoMark } from "@/components/ui/Logo";
import { PlayMark } from "@/components/ui/PlayMark";
import { RemoteImage } from "@/components/ui/RemoteImage";
import { formatFor } from "@/content/projects";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/cn";

type Props = {
  project: Project;
  index: number;
  total: number;
  /** feature: big tile on Home. compact: small tile on Home. grid: tile on the Work page. */
  variant: "feature" | "compact" | "grid";
  className?: string;
};

const heights = { feature: "h-[482px] max-md:h-[242px]", compact: "h-[212px] max-md:h-[242px]", grid: "h-[300px] max-sm:h-[240px]" } as const;
const pad = (n: number) => String(n).padStart(2, "0");

/** A project tile: viewfinder frame with the details underneath. The whole tile opens the project page. */
export function WorkFrame({ project, index, total, variant, className }: Props) {
  const feature = variant === "feature";
  const grid = variant === "grid";
  const sample = Boolean(project.placeholder);
  return (
    <Link href={`/work/${project.slug}`} aria-label={`${project.title}, ${project.client}`} className={cn("group block", className)}>
      <ViewFrame className={heights[variant]} pull={grid}>
        {project.image && <RemoteImage src={project.image} alt="" className="absolute inset-0 size-full object-cover" />}
        <span className="tag tag-square absolute left-[34px] top-8 z-[2] max-sm:!left-6 max-sm:!top-6">{project.category}</span>
        <span className={cn(frameLabel, "right-[34px] top-[38px]")}>
          {pad(index)} / {pad(total)}
        </span>
        <span className={cn(frameLabel, "bottom-9 left-[34px]")}>{formatFor(project.category)}</span>
        <span className={cn(frameLabel, "bottom-9 right-[34px]")}>{project.year}</span>
        <span aria-hidden="true" className="absolute inset-0 z-[2] grid place-items-center">
          {feature ? <PlayMark className="size-[120px]" /> : <LogoMark className={grid ? "w-16 transition-transform duration-500 group-hover:scale-[1.15]" : "w-[50px]"} sizes="64px" />}
        </span>
      </ViewFrame>

      <div className={cn("flex items-baseline justify-between gap-4", feature ? "mt-[22px]" : "mt-[18px]", grid && "border-b border-line pb-3.5")}>
        <h3 className={cn("font-display font-bold", feature ? "text-[30px]" : "text-[22px]")}>{project.title}</h3>
        <span className={cn("text-body", grid ? "text-[13px]" : "text-[14px]")}>{grid && sample ? "Placeholder" : project.year}</span>
      </div>
      {feature && project.summary && <p className="mt-2 leading-[1.6] text-body">{project.summary}</p>}
      <dl className={cn("grid grid-cols-[1fr_1.5fr] gap-4 text-[14px] leading-[normal]", grid ? "mt-3.5" : "mt-4 border-t border-line pt-3")}>
        {[
          ["Client", project.client],
          ["Delivered", project.delivered],
        ].map(([term, value]) => (
          <div key={term}>
            <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">{term}</dt>
            <dd className={grid ? "mt-1" : undefined}>{value}</dd>
          </div>
        ))}
      </dl>
      {feature && (
        <span className="mt-[18px] inline-flex items-center gap-3 text-small font-medium text-accent">
          View project
          <span aria-hidden="true" className="h-px w-10 origin-left bg-current transition-transform duration-(--dur-fast) group-hover:scale-x-[1.8]" />
        </span>
      )}
    </Link>
  );
}
