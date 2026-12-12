import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { LogoMark } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline";
type Size = "md" | "xl";

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };
type AsLink = Common & { href: string } & Omit<React.ComponentProps<typeof Link>, "href" | "children" | "className">;
type AsButton = Common & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className">;

const base =
  "group relative inline-flex shrink-0 items-center justify-between gap-4 rounded-full font-body font-medium select-none whitespace-nowrap " +
  "transition-[background-color,border-color,box-shadow,color] duration-(--dur-base) ease-expo disabled:pointer-events-none disabled:opacity-50";

const sizes: Record<Size, { box: string; badge: string; mark: string }> = {
  md: { box: "h-[3.25rem] ps-6 pe-2 text-[0.9375rem]", badge: "size-9", mark: "w-3.5" },
  xl: { box: "h-[3.875rem] ps-8 pe-2.5 text-[1.0625rem]", badge: "size-11", mark: "w-4" },
};

const variants: Record<Variant, { box: string; badge: string }> = {
  // Mint fill, dark text, 1px mint ring and a soft glow; lighter mint with a wider ring on hover.
  primary: {
    box: "bg-accent text-on-accent ring-1 ring-accent shadow-glow hover:bg-accent-hover hover:shadow-glow-hover",
    badge: "bg-ink",
  },
  outline: {
    box: "border border-line-accent bg-transparent text-heading hover:border-accent",
    badge: "bg-brand",
  },
};

/** Pill button. Every one ends in a circular badge holding the logo mark; on hover the badge slides 3px and tilts. */
export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", className, children, ...rest } = props;
  const s = sizes[size];
  const v = variants[variant];
  const cls = cn(base, s.box, v.box, className);
  const inner = (
    <>
      <span className="min-w-0 truncate">{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          "grid shrink-0 place-items-center rounded-full transition-transform duration-(--dur-base) ease-expo group-hover:translate-x-[3px] group-hover:-rotate-[10deg]",
          s.badge,
          v.badge,
        )}
      >
        <LogoMark className={s.mark} sizes="24px" />
      </span>
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...linkRest } = rest as Omit<AsLink, keyof Common>;
    // In-page anchors use a plain link so Lenis handles the scroll; other internal routes get the page transition.
    const anchor = href.startsWith("#") || href.startsWith("/#");
    return anchor || /^(https?:|mailto:)/.test(href) ? (
      <Link href={href} className={cls} {...linkRest}>
        {inner}
      </Link>
    ) : (
      <TransitionLink href={href} className={cls} {...(linkRest as object)}>
        {inner}
      </TransitionLink>
    );
  }
  return (
    <button type="button" className={cls} {...(rest as Omit<AsButton, keyof Common>)}>
      {inner}
    </button>
  );
}
