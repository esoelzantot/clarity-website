import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { LogoLockup } from "@/components/ui/Logo";
import { services } from "@/content/home";
import { nav, site } from "@/content/site";

const columns = [
  { title: "Company", links: nav.map((n) => ({ label: n.label, href: n.href })) },
  { title: "Services", links: services.items.map((s) => ({ label: s.title, href: "/#services" })) },
] as const;

/** Sign-off: lockup and a line about the studio, three link columns, the big faded lockup, the legal line. */
export function Footer() {
  return (
    <footer className="relative overflow-x-clip border-t border-line pt-20">
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.5fr]">
          <div className="max-w-[32ch]">
            <Link href="/" aria-label={`${site.name}, home`} className="inline-block">
              <LogoLockup height={60} />
            </Link>
            <p className="mt-6 text-body">{site.tagline}</p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-display text-h4 text-heading">{col.title}</h2>
              <ul className="mt-5 grid gap-1">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="inline-flex min-h-11 items-center text-body transition-colors hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="font-display text-h4 text-heading">Contact</h2>
            <ul className="mt-5 grid gap-1">
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center break-words text-body transition-colors hover:text-accent">
                  {site.email}
                </a>
              </li>
              {site.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-body transition-colors hover:text-accent"
                  >
                    <Icon name={s.icon} className="size-4" />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Big faded lockup, a quiet closing mark. */}
        <div aria-hidden="true" className="pointer-events-none mt-20 flex justify-center opacity-[0.09] select-none">
          <LogoLockup className="h-auto w-full max-w-[56rem]" />
        </div>

        <p className="border-t border-line py-8 text-small text-muted">
          © {site.year} {site.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
