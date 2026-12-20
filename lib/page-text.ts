import { heroStatics, type PageHeroContent } from "@/content/page-heroes";
import type { PageContent } from "@/lib/types";

/** Two keys as the [solid, outline] pair every title uses. */
export const titleLines = (c: PageContent, first: string, second: string) => [c[first], c[second]] as const;

/** A "one per line" field as a list. */
export const lineList = (text: string) =>
  text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

/** The top of an inner page, built from the dashboard's texts and the page's fixed parts. */
export function heroFor(c: PageContent, page: keyof typeof heroStatics, primaryHref?: string): PageHeroContent {
  const s = heroStatics[page];
  const secondary = "scrollTo" in s.secondary ? { label: c[`${page}.hero.secondaryButton`], scrollTo: s.secondary.scrollTo } : { label: c[`${page}.hero.secondaryButton`], href: s.secondary.href };
  return {
    name: s.name,
    icon: s.icon,
    lines: titleLines(c, `${page}.hero.titleLine1`, `${page}.hero.titleLine2`),
    sub: c[`${page}.hero.subtitle`],
    tags: lineList(c[`${page}.hero.tags`]),
    primary: { label: c[`${page}.hero.primaryButton`], href: primaryHref ?? s.primaryHref },
    secondary,
  };
}
