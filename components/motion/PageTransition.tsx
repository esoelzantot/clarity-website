"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { LogoMark } from "@/components/ui/Logo";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { motion, prefersReducedMotion } from "@/lib/motion";
import { useLenis } from "./SmoothScroll";

type TransitionApi = { navigate: (href: string) => void };

const TransitionContext = createContext<TransitionApi>({ navigate: () => {} });
export const usePageTransition = () => useContext(TransitionContext);

/**
 * Cover → route change → reveal. Only transform is animated.
 * Back/forward navigation skips the cover and just changes the route.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const overlay = useRef<HTMLDivElement>(null);
  const covered = useRef(false);
  const busy = useRef(false);

  const reveal = useCallback(() => {
    const el = overlay.current;
    if (!el || !covered.current) return;
    covered.current = false;
    gsap.to(el, {
      yPercent: -100,
      duration: motion.duration.slow,
      delay: 0.1,
      ease: motion.ease.inOut,
      onComplete: () => {
        gsap.set(el, { y: 0, yPercent: 100, pointerEvents: "none" });
        busy.current = false;
      },
    });
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const el = overlay.current;
      if (!el || busy.current || prefersReducedMotion()) {
        router.push(href);
        return;
      }
      busy.current = true;
      // `y: 0` drops the px offset GSAP derives from the initial CSS translate.
      gsap.set(el, { y: 0, yPercent: 100, pointerEvents: "auto" });
      gsap.to(el, {
        yPercent: 0,
        duration: motion.duration.slow * 0.75,
        ease: motion.ease.inOut,
        onComplete: () => {
          covered.current = true;
          router.push(href);
          // Fail-safe: never leave the screen covered if the route stalls.
          gsap.delayedCall(4, reveal);
        },
      });
    },
    [router, reveal],
  );

  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    ScrollTrigger.refresh();
    reveal();
  }, [pathname, lenis, reveal]);

  const api = useMemo(() => ({ navigate }), [navigate]);

  return (
    <TransitionContext.Provider value={api}>
      {children}
      <div
        ref={overlay}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-(--z-transition) bg-canvas"
        style={{ transform: "translateY(100%)" }}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-accent" />
        <div className="absolute inset-0 grid place-items-center">
          <LogoMark className="w-14" sizes="56px" />
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
