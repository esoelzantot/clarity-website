"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { LogoButton } from "@/components/ui/LogoButton";
import { Icon, type IconName } from "@/components/ui/Icon";
import { LogoLockup } from "@/components/ui/Logo";
import { gsap } from "@/lib/gsap";
import { motion, prefersReducedMotion } from "@/lib/motion";
import { isActive, nav, primaryCta, site, type Social } from "@/content/site";
import { cn } from "@/lib/cn";

type Props = { open: boolean; onClose: () => void; id: string; email: string; socials: Social[] };

const navIcons: Record<(typeof nav)[number]["label"], IconName> = {
  Home: "home",
  Work: "film",
  Services: "layers",
  About: "users",
  Contact: "mail",
};

/** Full-screen menu. Panel slides in on transform; rows stagger in. Esc and link clicks close it. */
export function MobileMenu({ open, onClose, id, email, socials }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const first = useRef(true);

  // Animate open / close.
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const rows = el.querySelectorAll("[data-menu-row]");
    const instant = prefersReducedMotion() || first.current;
    first.current = false;

    if (open) {
      document.documentElement.style.overflow = "hidden"; // lock page scroll behind the menu
      gsap.set(el, { visibility: "visible" });
      // `y: 0` resets the px offset GSAP derives from the initial CSS translate.
      gsap.fromTo(
        el,
        { y: 0, yPercent: -100 },
        { yPercent: 0, duration: instant ? 0 : motion.duration.slow * 0.8, ease: motion.ease.inOut },
      );
      gsap.fromTo(
        rows,
        { yPercent: 40, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: instant ? 0 : motion.duration.slow, stagger: motion.stagger, delay: instant ? 0 : 0.25, ease: motion.ease.out },
      );
      el.querySelector<HTMLElement>("a")?.focus();
    } else {
      document.documentElement.style.overflow = "";
      gsap.to(el, {
        y: 0,
        yPercent: -100,
        duration: instant ? 0 : motion.duration.slow * 0.7,
        ease: motion.ease.inOut,
        onComplete: () => {
          gsap.set(el, { visibility: "hidden" });
        },
      });
    }
    return () => {
      gsap.killTweensOf([el, rows]);
    };
  }, [open]);

  // Esc closes; close on route change.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  useEffect(() => onClose(), [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={panel}
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      className="fixed inset-0 z-(--z-menu) flex flex-col bg-canvas lg:hidden"
      style={{ transform: "translateY(-100%)", visibility: "hidden" }}
    >
      <div className="flex h-(--header-h) shrink-0 items-center justify-between border-b border-line px-(--gutter)">
        <Link href="/" onClick={onClose} aria-label={`${site.name}, home`}><LogoLockup height={40} /></Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="grid size-12 place-items-center rounded-full border border-line-accent text-accent transition-colors duration-(--dur-fast) hover:border-accent"
        >
          <Icon name="close" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain px-(--gutter) pb-8 pt-5">
        <nav aria-label="Main">
          <ul className="grid gap-2">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} data-menu-row>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex min-h-16 items-center gap-4 overflow-hidden rounded-tile px-3 pe-4 font-display text-h4 transition-colors duration-(--dur-fast)",
                      active ? "bg-accent-wash text-heading" : "text-nav hover:bg-surface hover:text-heading",
                    )}
                  >
                    {active && <span aria-hidden="true" className="absolute inset-y-3 start-0 w-[3px] rounded-full bg-accent" />}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-11 shrink-0 place-items-center rounded-icon border",
                        active ? "border-accent bg-accent text-on-accent" : "border-line bg-field text-accent",
                      )}
                    >
                      <Icon name={navIcons[item.label]} className="size-5" />
                    </span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-6 border-t border-line pt-6" data-menu-row>
          <LogoButton href={primaryCta.href} onClick={onClose} className="w-full">{primaryCta.label}</LogoButton>

          <ul className="mt-4 grid gap-3">
            <li>
              <a
                href={`mailto:${email}`}
                className="panel flex min-h-16 items-center gap-4 px-4 py-3 transition-colors duration-(--dur-fast) hover:border-accent"
              >
                <Icon name="mail" className="size-5 shrink-0 text-accent" />
                <span className="min-w-0">
                  <span className="block text-label uppercase text-muted">Email us</span>
                  <span className="block break-all text-small font-medium text-heading">{email}</span>
                </span>
              </a>
            </li>
            <li className={socials.length ? undefined : "hidden"}>
              <ul className="grid grid-cols-2 gap-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="panel flex min-h-14 items-center gap-3 px-4 text-small font-medium text-heading transition-colors duration-(--dur-fast) hover:border-accent"
                    >
                      <Icon name={s.icon} className="size-5 text-accent" />
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
