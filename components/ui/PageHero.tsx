import Link from "next/link";
import { LogoButton } from "@/components/ui/LogoButton";
import { PageBackdrop } from "@/components/ui/PageBackdrop";
import { ScrollButton } from "@/components/ui/ScrollButton";
import type { HeroAction, HeroIcon, PageHeroContent } from "@/content/page-heroes";

export type Crumb = { label: string; href: string };

type Props = {
  content: PageHeroContent;
  /** Links before the current page. Defaults to Home. */
  trail?: readonly Crumb[];
  id?: string;
};

const ICONS: Record<HeroIcon, React.ReactNode> = {
  work: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4" />
    </>
  ),
  services: (
    <>
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
  about: (
    <>
      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  contact: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  play: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M10 9.5l5 2.5-5 2.5z" />
    </>
  ),
};

const sep = "block h-px w-7 bg-line-frame";
const crumbLink =
  "relative inline-flex min-h-10 items-center after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-(--dur-fast) hover:text-accent hover:after:scale-x-100 motion-reduce:after:transition-none";

function Ghost({ action }: { action: HeroAction }) {
  const cls = "inline-flex min-h-14 items-center rounded-full border border-line-frame px-8 text-[15px] font-medium transition-colors duration-(--dur-fast) hover:border-accent";
  if (action.scrollTo) return <ScrollButton target={action.scrollTo}>{action.label}</ScrollButton>;
  if (action.href?.startsWith("mailto:"))
    return (
      <a href={action.href} className={cls}>
        {action.label}
      </a>
    );
  return (
    <Link href={action.href ?? "/"} className={cls}>
      {action.label}
    </Link>
  );
}

/** Top of every inner page: breadcrumb, icon tile, two-line title, text, buttons, tags and a film-strip divider. */
export function PageHero({ content, trail = [{ label: "Home", href: "/" }], id = "page-title" }: Props) {
  const { name, icon, lines, sub, tags, primary, secondary } = content;
  return (
    <header className="relative mb-[72px] pb-[88px] pt-[76px] max-md:mb-12 max-md:pb-16 max-md:pt-[100px]">
      <PageBackdrop className="-top-[200px]" markClassName="top-[90px] max-md:-right-[110px] md:-right-[240px]" />
      <nav aria-label="Breadcrumb" className="mb-12 max-[900px]:mb-7">
        <ol className="flex flex-wrap items-center gap-x-3.5 text-[12px] font-medium uppercase tracking-[0.16em] text-body">
          {trail.map((c) => (
            <li key={c.href} className="flex items-center gap-3.5">
              <Link href={c.href} className={crumbLink}>
                {c.label}
              </Link>
              <span aria-hidden="true" className={sep} />
            </li>
          ))}
          <li aria-current="page" className="flex min-h-10 items-center gap-2.5 text-heading">
            <span aria-hidden="true" className="size-1.5 bg-accent" />
            {name}
          </li>
        </ol>
      </nav>

      <span aria-hidden="true" className="hero-tile">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          {ICONS[icon]}
        </svg>
      </span>

      <h1 id={id} className="max-w-[900px] font-display text-[clamp(44px,8.4vw,116px)] font-bold leading-none tracking-[-0.02em] text-heading max-md:max-w-full">
        {lines[0]}
        {lines[1] && (
          <>
            <br />
            <span className="outline-text pull-focus">{lines[1]}</span>
          </>
        )}
      </h1>
      <p className="mt-7 max-w-[480px] text-[18px] leading-[1.7] text-body max-md:text-base">{sub}</p>

      {(primary || secondary) && (
        <div className="mt-9 flex flex-wrap items-start gap-3.5">
          {primary && (
            <LogoButton href={primary.href ?? "/contact"} variant="primary">
              {primary.label}
            </LogoButton>
          )}
          {secondary && <Ghost action={secondary} />}
        </div>
      )}

      {tags.length > 0 && (
        <ul className="mt-14 flex flex-wrap gap-x-6 gap-y-2 max-md:mt-10">
          {tags.map((tag) => (
            <li key={tag} className="flex items-center gap-[9px] text-[14px] text-soft before:size-1.5 before:rounded-full before:bg-accent before:content-['']">
              {tag}
            </li>
          ))}
        </ul>
      )}

      <div aria-hidden="true" className="film-strip absolute inset-x-0 bottom-0" />
    </header>
  );
}
