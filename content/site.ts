import type { IconName } from "@/components/ui/Icon";

type Social = { label: string; href: string; icon: IconName };

// TODO: REPLACE — real profile URLs
const social: readonly Social[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
  { label: "Facebook", href: "https://www.facebook.com/", icon: "facebook" },
];

// TODO: REPLACE — confirm all values with the client before launch.
export const site = {
  name: "Clarity Media Production",
  shortName: "Clarity",
  tagline: "A photography and video production studio crafting considered visual stories.",
  description:
    "Clarity Media Production plans, shoots and finishes photography and film for brands, businesses and events.",
  email: "clarity.mediaproduction@gmail.com",
  year: 2026,
  social,
} as const;

/** Sections of the home page. "About" points at the how-we-work section until an /about page exists. */
export const nav = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#process" },
  { label: "Contact", href: "/#contact" },
] as const;

export const primaryCta = { label: "Start a project", href: "/#contact" } as const;
