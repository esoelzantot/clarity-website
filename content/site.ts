import type { IconName } from "@/components/ui/Icon";

export type Social = { label: string; href: string; icon: IconName };

/** Social links come from the dashboard (Settings). Only links that are filled in are shown. */
export const socialLinks = (settings: { instagram: string }): Social[] =>
  settings.instagram ? [{ label: "Instagram", href: settings.instagram, icon: "instagram" }] : [];

// TODO: REPLACE — confirm all values with the client before launch.
export const site = {
  name: "Clarity Media Production",
  shortName: "Clarity",
  tagline: "A photography and video production studio crafting considered visual stories.",
  description:
    "Clarity Media Production plans, shoots and finishes photography and film for brands, businesses and events.",
  email: "clarity.mediaproduction@gmail.com",
  year: 2026,
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const primaryCta = { label: "Start a project", href: "/contact" } as const;

/** Work stays highlighted on its project pages. */
export const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
