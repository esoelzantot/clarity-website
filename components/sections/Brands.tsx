"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BrandCard } from "@/components/brands/BrandCard";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { Brand } from "@/lib/types";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/cn";

const SPEED = 36; // px per second
/** First card of each dot's segment: [0, 4, 7] for ten brands, a single page for a handful. */
const startsFor = (n: number) => (n >= 6 ? [0, Math.round(n * 0.4), Math.round(n * 0.7)] : [0]);
const COPIES = 3; // the middle copy is "home", so there is always a set to swipe into on both sides

const arrow =
  "grid size-[52px] place-items-center rounded-full border border-line-frame bg-brand pb-1 text-[30px] leading-none text-white hover:border-accent";

/**
 * Brand marquee on a native scroll container: it drifts by itself (by request, also under reduced motion),
 * swipes on touch, and has prev/next arrows and dots. Hover, keyboard focus and touch pause it.
 */
export function Brands({ index, total, brands, eyebrow, lines }: { index: number; total: number; brands: Brand[]; eyebrow: string; lines: readonly [string, string] }) {
  const count = brands.length;
  const starts = startsFor(count);
  const moving = count >= 4; // a few logos just sit in a row
  const view = useRef<HTMLDivElement>(null);
  const pos = useRef(0); // exact position; scrollLeft may be rounded by the browser
  const dims = useRef({ group: 0, pitch: 1 });
  const hold = useRef({ hover: false, focus: false, touch: false });
  const gliding = useRef<gsap.core.Tween | null>(null);
  const resume = useRef<number | undefined>(undefined);
  const [active, setActive] = useState(0);

  const held = () => hold.current.hover || hold.current.focus || hold.current.touch;

  /** Keep the position inside the middle copy and write it out. */
  const place = useCallback((next: number) => {
    const el = view.current;
    const { group, pitch } = dims.current;
    if (!el || !group) return;
    pos.current = group + ((((next - group) % group) + group) % group);
    el.scrollLeft = pos.current;
    const card = (pos.current - group) / pitch;
    let segment = 0;
    startsFor(count).forEach((s, i) => {
      if (card >= s - 0.5) segment = i;
    });
    setActive(segment);
  }, [count]);

  useEffect(() => {
    const el = view.current;
    if (!el || !moving) return;
    const measure = () => {
      const cards = el.querySelectorAll("li");
      if (cards.length <= count) return;
      const group = cards[count].offsetLeft - cards[0].offsetLeft;
      const travelled = dims.current.group ? (pos.current - dims.current.group) / dims.current.group : 0;
      dims.current = { group, pitch: cards[1].offsetLeft - cards[0].offsetLeft };
      place(group * (1 + travelled));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    const tick = (_t: number, delta: number) => {
      const h = hold.current;
      if (h.hover || h.focus || h.touch || gliding.current) return;
      place(pos.current + (SPEED * delta) / 1000);
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      gliding.current?.kill();
      window.clearTimeout(resume.current);
      ro.disconnect();
    };
  }, [place, count, moving]);

  const glide = (target: number) => {
    gliding.current?.kill();
    const state = { v: pos.current };
    gliding.current = gsap.to(state, {
      v: target,
      duration: 0.8,
      ease: "power3.inOut",
      onUpdate: () => place(state.v),
      onComplete: () => {
        gliding.current = null;
      },
    });
  };

  const step = (direction: 1 | -1) => glide(pos.current + direction * dims.current.pitch);

  const goTo = (segment: number) => {
    const { group, pitch } = dims.current;
    let target = group + starts[segment] * pitch;
    if (target <= pos.current + 1) target += group; // always glide forward
    glide(target);
  };

  return (
    <section
      id="brands"
      aria-labelledby="brands-title"
      className="pt-[110px] max-md:pt-20"
      onPointerEnter={(e) => e.pointerType === "mouse" && (hold.current.hover = true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && (hold.current.hover = false)}
      onFocus={(e) => (hold.current.focus = e.target.matches(":focus-visible"))}
      onBlur={() => (hold.current.focus = false)}
    >
      <Container>
        <SectionTitle
          id="brands-title"
          index={index}
          total={total}
          label={eyebrow}
          lines={lines}
          aside={
            <div className={cn("flex gap-3", !moving && "hidden")}>
              <button type="button" aria-label="Previous brands" className={arrow} onClick={() => step(-1)}>‹</button>
              <button type="button" aria-label="Next brands" className={arrow} onClick={() => step(1)}>›</button>
            </div>
          }
        />

        <div
          ref={view}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client brands"
          tabIndex={0}
          className="no-scrollbar mt-11 overflow-x-auto py-2.5"
          onTouchStart={() => {
            window.clearTimeout(resume.current);
            gliding.current?.kill();
            gliding.current = null;
            hold.current.touch = true;
          }}
          onTouchEnd={() => {
            resume.current = window.setTimeout(() => {
              hold.current.touch = false;
            }, 1200);
          }}
          onScroll={(e) => {
            if (held() && !gliding.current) place(e.currentTarget.scrollLeft);
          }}
        >
          <ul className="flex gap-[18px]">
            {/* Only the middle copy is announced. */}
            {Array.from({ length: moving ? COPIES : 1 }, (_, copy) =>
              brands.map((brand) => <BrandCard key={`${copy}-${brand.id}`} brand={brand} hidden={moving && copy !== 1} />),
            )}
          </ul>
        </div>

        <div role="group" aria-label="Choose which brands to show" className={cn("mt-3 flex justify-center", (!moving || starts.length < 2) && "hidden")}>
          {starts.map((start, i) => (
            <button
              key={start}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show brands ${i + 1} of ${starts.length}`}
              aria-current={i === active}
              className="grid h-11 min-w-9 place-items-center px-1"
            >
              <span className={cn("block h-2 rounded-full transition-[width,background-color] duration-(--dur-base)", i === active ? "w-7 bg-accent" : "w-2 bg-line-frame")} />
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
