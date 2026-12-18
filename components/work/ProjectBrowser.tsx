"use client";

import { useState } from "react";
import { WorkFrame } from "@/components/media/WorkFrame";
import { categories, type Category, type Project } from "@/lib/types";
import { cn } from "@/lib/cn";

type Filter = "all" | Category;
const filters: { id: Filter; label: string }[] = [{ id: "all", label: "All work" }, ...categories.map((c) => ({ id: c, label: c }))];

/** Filter chips, the count, and the grid. Every other tile on the unfiltered grid is wide. */
export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = projects.filter((p) => filter === "all" || p.category === filter);
  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-7 mt-12 flex flex-wrap items-center gap-2.5">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className="min-h-11 rounded-full border border-line-frame px-5 text-[14px] font-medium text-soft transition-colors duration-(--dur-fast) hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-ink"
          >
            {f.label}
          </button>
        ))}
        <span aria-live="polite" className="ml-auto text-[13px] font-medium text-body max-sm:m-0 max-sm:w-full">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-x-5 gap-y-10 [grid-auto-flow:dense] max-lg:grid-cols-2 max-sm:grid-cols-1">
        {shown.map((p, i) => {
          const position = projects.indexOf(p) + 1;
          const wide = filter === "all" && i % 5 === 0;
          return <WorkFrame key={p.id} project={p} index={position} total={projects.length} variant="grid" className={cn(wide && "sm:max-lg:col-span-1 lg:col-span-2")} />;
        })}
      </div>
    </>
  );
}
