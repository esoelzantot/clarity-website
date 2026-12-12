/** JS mirror of the motion tokens in styles/tokens.css. Keep both in sync. */
export const motion = {
  duration: { fast: 0.2, base: 0.45, slow: 0.9 },
  ease: { out: "expo.out", inOut: "expo.inOut" },
  stagger: 0.06,
} as const;

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True on devices with a real hover pointer (mouse / trackpad). */
export const hasFinePointer = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;
