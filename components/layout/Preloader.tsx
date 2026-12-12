"use client";

import { useEffect, useRef } from "react";
import { LogoMark } from "@/components/ui/Logo";
import { gsap } from "@/lib/gsap";
import { motion, prefersReducedMotion } from "@/lib/motion";

/**
 * First-visit loader: the logo mark pulls focus (blurred copy, sharp copy fades in), then the panel
 * lifts away. Shown once per session; CSS keeps it hidden for returning visitors, no-JS and reduced
 * motion (see globals.css). Only transform and opacity animate.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const skip = document.documentElement.hasAttribute("data-seen") || prefersReducedMotion();
    try {
      sessionStorage.setItem("clarity-seen", "1");
    } catch {
      /* storage blocked: the loader simply shows again next visit */
    }
    if (skip) return;

    const sharp = el.querySelector("[data-sharp]");
    const word = el.querySelector("[data-word]");
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: motion.ease.out }, onComplete: () => gsap.set(el, { display: "none" }) })
        .fromTo(sharp, { opacity: 0 }, { opacity: 1, duration: 0.9, ease: "power2.inOut" }, 0.1)
        .fromTo(word, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6 }, 0.5)
        .to(el, { yPercent: -100, duration: motion.duration.slow * 0.9, ease: motion.ease.inOut }, 1.35);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      data-preloader
      aria-hidden="true"
      className="fixed inset-0 z-(--z-preloader) place-items-center bg-canvas"
    >
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-28 w-[6.5rem]">
          <LogoMark className="absolute inset-0 size-full scale-110 opacity-60 blur-xl" sizes="112px" />
          <div data-sharp className="absolute inset-0 opacity-0">
            <LogoMark className="size-full object-contain" sizes="112px" />
          </div>
        </div>
        <p data-word className="text-label uppercase text-muted opacity-0">
          Clarity Media Production
        </p>
      </div>
    </div>
  );
}
