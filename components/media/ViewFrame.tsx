import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const corners = [
  "left-0 top-0 border-l-2 border-t-2",
  "right-0 top-0 border-r-2 border-t-2",
  "left-0 bottom-0 border-l-2 border-b-2",
  "right-0 bottom-0 border-r-2 border-b-2",
] as const;

const ticks = ["left-1/2 top-3 h-2.5 w-px", "left-1/2 bottom-3 h-2.5 w-px", "left-3 top-1/2 h-px w-2.5", "right-3 top-1/2 h-px w-2.5"] as const;

/**
 * The "viewfinder": dotted panel, inset matte line, four corner brackets and edge ticks. Put it inside a
 * `group` and the brackets turn mint and grow on hover (`pull` also moves them outwards).
 */
export function ViewFrame({ className, pull, children }: { className?: string; pull?: boolean; children?: ReactNode }) {
  return (
    <div className={cn("frame", className)}>
      <span aria-hidden="true" className={cn("pointer-events-none absolute inset-3 z-[2]", pull && "group-hover:inset-2")}>
        {corners.map((c) => (
          <i key={c} className={cn("corner", c)} />
        ))}
      </span>
      {ticks.map((c) => (
        <span key={c} aria-hidden="true" className={cn("absolute bg-heading/50", c)} />
      ))}
      {children}
    </div>
  );
}

/** Small caption in a frame corner. */
export const frameLabel = "absolute z-[2] text-[11px] font-medium leading-none tracking-[0.16em] text-soft";
