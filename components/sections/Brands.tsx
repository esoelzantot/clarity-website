"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { brandSlides } from "@/content/home";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/*
 * TODO: REPLACE — typographic stand-ins for the real client logos. Each brand gets its own treatment
 * so the tiles read as different marks. Swap for monochrome SVGs when they arrive.
 */
const wordmark: Record<string, string> = {
  Oriflame: "font-serif text-xl italic tracking-wide",
  MAMIBA: "font-display text-xl tracking-[0.18em]",
  "My Way": "font-serif text-2xl italic",
  "Farida Osman": "font-body text-sm font-medium uppercase tracking-[0.22em]",
  CIPE: "font-display text-3xl tracking-tight",
  "Essence Naturals": "font-serif text-lg leading-tight",
  BYD: "font-display text-3xl tracking-[0.08em]",
  ANA: "font-body text-2xl font-normal tracking-[0.4em]",
  Kia: "font-display text-3xl lowercase",
  LA7: "font-display text-3xl tracking-tighter",
};

const brands = brandSlides.flat();
/** Index of the first tile of each dot's segment: [0, 4, 7]. */
const starts = brandSlides.map((_, i) => brandSlides.slice(0, i).reduce((n, s) => n + s.length, 0));
const SPEED = 36; // px per second
// Three copies: the viewport (up to 2560px) plus one full group must always be covered while the track wraps.
const COPIES = 3;

function Group({ hidden }: { hidden: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-4 pe-4 sm:gap-5 sm:pe-5" data-group>
      {brands.map((name) => (
        <li key={name} className="panel grid size-28 shrink-0 place-items-center px-3 text-center text-heading sm:size-32">
          <span className={cn("text-balance", wordmark[name])}>{name}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Brand slider: the tiles drift left all the time, wrapping without a seam. The dots show which third
 * of the set is in front; pressing one glides the track to that segment and the drift carries on.
 * Hover and keyboard focus pause it.
 */
export function Brands() {
  const track = useRef<HTMLDivElement>(null);
  const pos = useRef(0); // px travelled, kept inside one group width
  const dims = useRef({ group: 1, pitch: 1 });
  const held = useRef(false);
  const gliding = useRef(false);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  const render = useCallback(() => {
    const el = track.current;
    if (!el) return;
    el.style.transform = `translate3d(${-pos.current}px,0,0)`;
    const tile = pos.current / dims.current.pitch;
    let next = 0;
    starts.forEach((s, i) => {
      if (tile >= s - 0.5) next = i;
    });
    if (next !== activeRef.current) {
      activeRef.current = next;
      setActive(next);
    }
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const g = el.querySelector<HTMLElement>("[data-group]");
      const tiles = g?.querySelectorAll("li");
      if (!g || !tiles || tiles.length < 2) return;
      dims.current = { group: g.offsetWidth, pitch: tiles[1].offsetLeft - tiles[0].offsetLeft };
      pos.current %= dims.current.group;
      render();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    // Runs on the shared GSAP ticker, so it stays in step with Lenis. Only transform changes.
    const tick = (_t: number, deltaMs: number) => {
      if (held.current || gliding.current) return;
      pos.current = (pos.current + (SPEED * deltaMs) / 1000) % dims.current.group;
      render();
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
    };
  }, [render]);

  const goTo = (segment: number) => {
    const { group, pitch } = dims.current;
    let target = starts[segment] * pitch;
    if (target <= pos.current + 1) target += group; // always glide forward
    gliding.current = true;
    const state = { v: pos.current };
    gsap.to(state, {
      v: target,
      duration: 1,
      ease: "power3.inOut",
      onUpdate: () => {
        pos.current = state.v % group;
        render();
      },
      onComplete: () => {
        pos.current = target % group;
        gliding.current = false;
        render();
      },
    });
  };

  return (
    <section aria-labelledby="brands-title" className="pb-(--section-y)">
      <Container>
        <SectionTitle
          id="brands-title"
          size="sm"
          index={`${brands.length}`}
          label="Clients"
          lines={["Brands we've", "worked with."]}
        />
      </Container>

      <div
        className="brands mt-10 overflow-hidden"
        role="region"
        aria-roledescription="carousel"
        aria-label="Client brands"
        onPointerEnter={() => (held.current = true)}
        onPointerLeave={() => (held.current = false)}
        onFocus={() => (held.current = true)}
        onBlur={() => (held.current = false)}
        tabIndex={0}
      >
        <div ref={track} className="flex w-max will-change-transform">
          {Array.from({ length: COPIES }, (_, i) => (
            <Group key={i} hidden={i > 0} />
          ))}
        </div>
      </div>

      <div role="group" aria-label="Choose which brands to show" className="mt-6 flex items-center justify-center">
        {brandSlides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show brands ${i + 1} of ${brandSlides.length}`}
            aria-current={i === active}
            className="grid h-11 min-w-9 place-items-center px-1.5"
          >
            <span
              className={cn(
                "block h-1.5 rounded-full transition-[width,background-color] duration-(--dur-base) ease-expo",
                i === active ? "w-8 bg-accent" : "w-1.5 bg-line-frame hover:bg-nav",
              )}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
