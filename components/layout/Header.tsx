"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { LogoLockup } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";
import { nav, primaryCta, site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Sticky, blurred, 80px high, 1px bottom border. Lockup on the left, a pill nav in the centre
 * (Home is the mint pill; hidden under 960px), the primary CTA on the right.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
    <header className="sticky top-0 z-(--z-header) h-(--header-h) border-b border-line bg-canvas/70 backdrop-blur-xl">
      <Container className="grid h-full grid-cols-[1fr_auto] items-center gap-6 min-[960px]:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label={`${site.name}, home`} className="justify-self-start">
          <LogoLockup height={46} priority />
        </Link>

        <nav aria-label="Main" className="hidden min-[960px]:block">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-surface/60 p-1">
            {nav.map((item) => {
              const active = item.href === pathname;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center rounded-full px-5 text-small font-medium transition-colors duration-(--dur-fast)",
                      active ? "bg-accent text-on-accent" : "text-nav hover:text-heading",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3 justify-self-end">
          {/* Wrapper hides it: Button's own display utility would win over `hidden`. The menu carries the CTA below 560px. */}
          <div className="hidden min-[560px]:block">
            <Button href={primaryCta.href}>{primaryCta.label}</Button>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-12 place-items-center rounded-full border border-line-accent text-heading min-[960px]:hidden"
          >
            <Icon name="menu" />
          </button>
        </div>
      </Container>
    </header>
    {/* Outside the header: its backdrop-filter would otherwise become the containing block of the fixed menu. */}
    <MobileMenu open={open} onClose={close} id="mobile-menu" />
    </>
  );
}
