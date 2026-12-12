"use client";

import { useEffect, useRef, useState } from "react";
import { budgetOptions } from "@/lib/inquiry";
import { cn } from "@/lib/cn";

/**
 * Budget range as a disclosure holding native radios: Enter/Space opens, arrows move, Enter picks,
 * Escape or a click outside closes. Works without JavaScript as a plain <details>.
 */
export function BudgetDropdown({ defaultValue = "" }: { defaultValue?: string }) {
  const root = useRef<HTMLDetailsElement>(null);
  const [value, setValue] = useState(defaultValue);

  const close = (refocus: boolean) => {
    const el = root.current;
    if (!el?.open) return;
    el.open = false;
    if (refocus) el.querySelector("summary")?.focus();
  };

  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) close(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(Boolean(root.current?.contains(document.activeElement)));
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <details
      ref={root}
      className="group/dd"
      onKeyDown={(e) => {
        // Enter on a radio would otherwise submit the whole form.
        if (e.key === "Enter" && (e.target as HTMLInputElement).type === "radio") {
          e.preventDefault();
          (e.target as HTMLInputElement).click();
          close(true);
        }
      }}
    >
      <summary className="flex min-h-[66px] cursor-pointer list-none items-center justify-between rounded-[16px] border border-line-field bg-(--c-input) px-5 group-open/dd:border-accent group-open/dd:shadow-[0_0_0_4px_rgb(127_232_200/0.14)] [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block text-[12px] text-field-label">Budget range (optional)</span>
          <span className="block text-[15px] font-medium">{value || "Choose a range"}</span>
        </span>
        <span aria-hidden="true" className="size-[9px] rotate-45 border-b-2 border-r-2 border-accent transition-transform duration-(--dur-fast) group-open/dd:rotate-[225deg]" />
      </summary>
      <div role="radiogroup" aria-label="Budget range" className="mt-2 rounded-[18px] border border-line-frame bg-(--c-input) p-2 shadow-[0_20px_50px_rgb(0_0_0/0.45)]">
        {budgetOptions.map((o) => (
          <label
            key={o.value}
            className="relative flex cursor-pointer items-center gap-3.5 rounded-[12px] px-3.5 py-3 hover:bg-(--c-hover-row) focus-within:bg-(--c-hover-row) focus-within:outline-2 focus-within:outline-accent has-[:checked]:bg-(--c-checked-row)"
            // A mouse click picks and closes; arrow keys only move the selection.
            onClick={(e) => e.detail > 0 && window.setTimeout(() => close(false), 120)}
          >
            <input type="radio" name="budget" value={o.value} defaultChecked={defaultValue === o.value} onChange={() => setValue(o.value)} className="peer absolute opacity-0" />
            <span aria-hidden="true" className="flex h-[18px] items-end gap-[3px]">
              {[7, 12, 18].map((h, i) => (
                <i key={h} className={cn("w-1 rounded-[2px]", i < o.level ? "bg-accent" : "bg-line-frame")} style={{ height: h }} />
              ))}
            </span>
            <span>
              <span className="block text-[15px] font-medium">{o.value}</span>
              <span className="block text-[12px] text-field-label">{o.hint}</span>
            </span>
            <span aria-hidden="true" className="ms-auto text-accent opacity-0 peer-checked:opacity-100">✓</span>
          </label>
        ))}
      </div>
    </details>
  );
}
