import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { LogoMark } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";

type Common = {
  variant?: "primary" | "outline" | "dark";
  size?: "md" | "xl";
  className?: string;
  children: ReactNode;
};
type AsLink = Common & { href: string; onClick?: () => void; "aria-label"?: string };
type AsButton = Common & { href?: undefined; as?: "button" | "span" } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className">;

/**
 * Pill button ending in a round badge with the logo mark, which slides and tilts on hover.
 * Renders a link, a button, or (as="span") plain decoration inside a card that is already a link.
 */
export function LogoButton(props: AsLink | AsButton) {
  const { variant = "outline", size = "md", className, children, ...rest } = props;
  const classes = cn(
    "btn",
    variant === "primary" && "btn-primary",
    variant === "dark" && "btn-dark",
    size === "xl" && "btn-xl",
    className,
  );
  const content = (
    <>
      <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
      <span aria-hidden="true" className="btn-badge">
        <LogoMark sizes="44px" />
      </span>
    </>
  );

  if (rest.href !== undefined) {
    const { href, ...link } = rest as Omit<AsLink, keyof Common>;
    if (href.startsWith("mailto:")) {
      return (
        <a href={href} className={classes} {...link}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...link}>
        {content}
      </Link>
    );
  }

  const { as = "button", type = "button", ...button } = rest as Omit<AsButton, keyof Common>;
  if (as === "span") return <span className={classes}>{content}</span>;
  return (
    <button type={type} className={classes} {...button}>
      {content}
    </button>
  );
}
