"use client";

import { useEffect, useRef, useState } from "react";
import { FeedbackCard } from "@/components/feedback/FeedbackCard";
import type { Feedback } from "@/content/feedback";
import { cn } from "@/lib/cn";

const INTERVAL = 4000;

/**
 * Below 960px the reviews are a swipeable slider (one per view, two on tablets) that advances by itself
 * (by request, also under reduced motion) and has dots. Touch, hover and keyboard focus pause it.
 * From 960px all three sit in a row and there is nothing to slide.
 */
export function FeedbackSlider({ items }: { items: readonly Feedback[] }) {
  const track = useRef<HTMLUListElement>(null);
  const hold = useRef({ hover: false, focus: false, touch: false });
  const resume = useRef<number | undefined>(undefined);
  const [pages, setPages] = useState(1);
  const [active, setActive] = useState(0);

  /** Distance between two neighbouring cards. */
  const step = () => {
    const [a, b] = track.current?.children ?? [];
    return a && b ? (b as HTMLElement).offsetLeft - (a as HTMLElement).offsetLeft : 0;
  };

  const goTo = (page: number) => track.current?.scrollTo({ left: page * step(), behavior: "smooth" });

  const sync = () => {
    const el = track.current;
    const size = step();
    if (!el || !size) return;
    setPages(Math.round((el.scrollWidth - el.clientWidth) / size) + 1);
    setActive(Math.round(el.scrollLeft / size));
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(sync); // also fires once on observe
    ro.observe(el);
    return () => {
      ro.disconnect();
      window.clearTimeout(resume.current);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Restarts after every move, so a swipe or a dot press gets the full interval.
  useEffect(() => {
    if (pages < 2) return;
    const timer = window.setInterval(() => {
      const h = hold.current;
      if (!h.hover && !h.focus && !h.touch && !document.hidden) goTo((active + 1) % pages);
    }, INTERVAL);
    return () => window.clearInterval(timer);
  }, [active, pages]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className="mt-12"
      onPointerEnter={(e) => e.pointerType === "mouse" && (hold.current.hover = true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && (hold.current.hover = false)}
      onFocus={(e) => (hold.current.focus = e.target.matches(":focus-visible"))}
      onBlur={() => (hold.current.focus = false)}
      onTouchStart={() => {
        window.clearTimeout(resume.current);
        hold.current.touch = true;
      }}
      onTouchEnd={() => {
        resume.current = window.setTimeout(() => (hold.current.touch = false), 1500);
      }}
    >
      <ul
        ref={track}
        onScroll={sync}
        tabIndex={pages > 1 ? 0 : undefined}
        aria-label="Client reviews"
        className="no-scrollbar relative flex snap-x snap-mandatory gap-5 overflow-x-auto py-1 lg:grid lg:grid-cols-3 lg:overflow-visible"
      >
        {items.map((item) => (
          <li key={item.role} className="grid shrink-0 basis-full snap-start md:basis-[calc((100%-20px)/2)]">
            <FeedbackCard item={item} />
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <div role="group" aria-label="Choose a review" className="mt-3 flex justify-center lg:hidden">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show review ${i + 1} of ${pages}`}
              aria-current={i === active}
              className="grid h-11 min-w-9 place-items-center px-1"
            >
              <span className={cn("block h-2 rounded-full transition-[width,background-color] duration-(--dur-base)", i === active ? "w-7 bg-accent" : "w-2 bg-line-frame")} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
