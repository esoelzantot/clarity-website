export type HeroIcon = "work" | "services" | "about" | "contact" | "play";

export type HeroAction = { label: string; href?: string; scrollTo?: string };

export type PageHeroContent = {
  /** Last breadcrumb item, the current page. */
  name: string;
  icon: HeroIcon;
  /** Solid first line, outline second line. */
  lines: readonly [string, string];
  sub: string;
  tags: readonly string[];
  primary?: HeroAction;
  secondary?: HeroAction;
};

/**
 * The parts of each inner page's top that the dashboard does not edit: its name, icon and where the buttons go.
 * The words come from the dashboard (content/page-content.ts), see lib/page-text.ts.
 */
export const heroStatics = {
  work: { name: "Work", icon: "work", primaryHref: "/contact", secondary: { scrollTo: "all-projects" } },
  services: { name: "Services", icon: "services", primaryHref: "/contact", secondary: { scrollTo: "all-services" } },
  about: { name: "About", icon: "about", primaryHref: "/contact", secondary: { href: "/work" } },
  contact: { name: "Contact", icon: "contact", primaryHref: "mailto:", secondary: { scrollTo: "brief" } },
} as const;
