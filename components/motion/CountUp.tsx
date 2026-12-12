"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { motion, prefersReducedMotion } from "@/lib/motion";

/** Counts from 0 to `value` once when scrolled into view. Server HTML and reduced motion show the final number. */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const node = useRef<HTMLSpanElement>(null);
  const final = `${value}${suffix}`;

  useEffect(() => {
    const el = node.current;
    if (!el || prefersReducedMotion()) return;
    const state = { n: 0 };
    el.textContent = `0${suffix}`;
    const tween = gsap.to(state, {
      n: value,
      duration: motion.duration.slow * 1.8,
      ease: motion.ease.out,
      paused: true,
      onUpdate: () => {
        el.textContent = `${Math.round(state.n)}${suffix}`;
      },
    });
    const trigger = ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => tween.play() });
    return () => {
      trigger.kill();
      tween.kill();
      el.textContent = final;
    };
  }, [value, suffix, final]);

  return <span ref={node}>{final}</span>;
}
