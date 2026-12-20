"use client";

import { useEffect, useRef, useState } from "react";

export type Option = { value: string; label: string; dot?: string };

/**
 * The dashboard's custom dropdown: a disclosure holding native radios. Arrow keys move, Enter or a click
 * picks, Esc and a click outside close it. Without JavaScript it is still a working <details>.
 */
export function AdminSelect({ name, label, options, defaultValue, onChange, className }: { name: string; label: string; options: Option[]; defaultValue: string; onChange?: (value: string) => void; className?: string }) {
  const root = useRef<HTMLDetailsElement>(null);
  const [value, setValue] = useState(defaultValue);
  const current = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    const close = (refocus: boolean) => {
      const el = root.current;
      if (!el?.open) return;
      el.open = false;
      if (refocus) el.querySelector("summary")?.focus();
    };
    const outside = (e: PointerEvent) => !root.current?.contains(e.target as Node) && close(false);
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !root.current?.open) return;
      // preventDefault keeps a native <dialog> from closing too: the first Esc only closes the list.
      e.preventDefault();
      e.stopPropagation();
      close(root.current.contains(document.activeElement));
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key, true);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key, true);
    };
  }, []);

  return (
    <details ref={root} className={className ? `dd ${className}` : "dd"}>
      <summary>
        <span>
          <small>{label}</small>
          <strong>{current?.label}</strong>
        </span>
        <em />
      </summary>
      <div className="pop" role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <label
            key={o.value}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                (e.currentTarget.querySelector("input") as HTMLInputElement).click();
                if (root.current) root.current.open = false;
                root.current?.querySelector("summary")?.focus();
              }
            }}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              defaultChecked={o.value === defaultValue}
              onChange={() => {
                setValue(o.value);
                onChange?.(o.value);
                // A mouse click closes the list; arrow keys keep it open while moving.
                window.setTimeout(() => root.current && document.activeElement?.tagName !== "INPUT" && (root.current.open = false), 120);
              }}
            />
            <i className={`sd ${o.dot ?? ""}`} />
            <span className="tx">{o.label}</span>
            <span className="ok" aria-hidden="true">✓</span>
          </label>
        ))}
      </div>
    </details>
  );
}
