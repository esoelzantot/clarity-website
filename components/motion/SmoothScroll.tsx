"use client";

import Lenis from "lenis";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

// Tiny external store so any client component can read the Lenis instance without prop drilling.
let current: Lenis | null = null;
const listeners = new Set<() => void>();
const publish = (next: Lenis | null) => {
  current = next;
  listeners.forEach((notify) => notify());
};
const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

/** Lenis instance, or null when smooth scroll is off (reduced motion / not mounted yet). */
export const useLenis = (): Lenis | null =>
  useSyncExternalStore(subscribe, () => current, () => null);

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const instance = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true });
    const onTick = (time: number) => instance.raf(time * 1000);

    instance.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    publish(instance);

    return () => {
      gsap.ticker.remove(onTick);
      instance.destroy();
      publish(null);
    };
  }, []);

  return <>{children}</>;
}
