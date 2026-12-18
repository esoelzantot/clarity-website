"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { LogoLockup } from "@/components/ui/Logo";
import { LogoButton } from "@/components/ui/LogoButton";
import { MobileMenu } from "./MobileMenu";
import { isActive, nav, primaryCta, site, type Social } from "@/content/site";
import { cn } from "@/lib/cn";

/** Sticky, blurred, 80px header: lockup, pill nav, CTA. Below 960px the nav and CTA move into the menu. */
export function Header({ email, socials }: { email: string; socials: Social[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <header className="sticky top-0 z-(--z-header) h-(--header-h) border-b border-line-header bg-canvas/[0.78] backdrop-blur-[14px]">
        <Container className="flex h-full items-center justify-between gap-6 px-8 md:px-8">
          <Link href="/" aria-label={`${site.name}, home`}>
            <LogoLockup height={46} priority />
          </Link>

          <nav aria-label="Main" className="max-lg:hidden">
            <ul className="flex items-center gap-1.5 rounded-full border border-line bg-pill p-1.5 text-small">
              {nav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block rounded-full px-[18px] py-[9px] transition-colors duration-(--dur-fast)",
                        active ? "bg-accent text-on-accent" : "text-nav hover:text-accent",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <LogoButton href={primaryCta.href} variant="primary" className="max-lg:hidden">
            {primaryCta.label}
          </LogoButton>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-12 place-items-center rounded-full border border-line-accent text-heading lg:hidden"
          >
            <Icon name="menu" />
          </button>
        </Container>
      </header>
      {/* Outside the header: its backdrop-filter would otherwise become the containing block of the fixed menu. */}
      <MobileMenu open={open} onClose={close} id="mobile-menu" email={email} socials={socials} />
    </>
  );
}
