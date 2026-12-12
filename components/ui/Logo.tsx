import Image from "next/image";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/*
 * Real logo files, extracted from the supplied artwork as transparent white PNGs:
 *   public/brand/lockup-white.png  full lockup (C mark + CLARITY / MEDIA PRODUCTION), 833 × 237
 *   public/brand/mark-white.png    the C camera mark alone, 381 × 415
 * TODO: REPLACE with the official SVGs when available. Never stretch, recolor or redraw them.
 */
const LOCKUP = { src: "/brand/lockup-white.png", w: 833, h: 237 } as const;
const MARK = { src: "/brand/mark-white.png", w: 381, h: 415 } as const;

/** Full lockup. Pass `height` (header 46, footer 60) and the width follows the 833:237 ratio; omit it to size with classes. */
export function LogoLockup({ height, className, priority = false }: { height?: number; className?: string; priority?: boolean }) {
  return (
    <Image
      src={LOCKUP.src}
      alt={site.name}
      width={LOCKUP.w}
      height={LOCKUP.h}
      priority={priority}
      sizes={height ? `${Math.round((height * LOCKUP.w) / LOCKUP.h)}px` : "(min-width: 896px) 896px, 100vw"}
      style={height ? { height, width: "auto" } : undefined}
      className={cn("block max-w-none", className)}
    />
  );
}

/** The C mark alone. Decorative by default (watermarks, badges); pass `label` where it stands in for the brand. */
export function LogoMark({ className, label, sizes = "64px" }: { className?: string; label?: string; sizes?: string }) {
  return (
    <Image
      src={MARK.src}
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      width={MARK.w}
      height={MARK.h}
      sizes={sizes}
      className={cn("block h-auto max-w-none select-none", className)}
    />
  );
}
