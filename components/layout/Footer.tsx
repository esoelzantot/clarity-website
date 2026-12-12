import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { LogoLockup } from "@/components/ui/Logo";
import { nav, primaryCta, site } from "@/content/site";
import { serviceOptions } from "@/lib/inquiry";

type FooterLink = { label: string; href: string };

const columns: { title: string; links: FooterLink[] }[] = [
  { title: "Company", links: nav.map((n) => ({ label: n.label, href: n.href })) },
  {
    title: "Services",
    links: serviceOptions
      .filter((s) => s !== "Not sure yet")
      .map((s) => ({ label: s === "Editing and post" ? "Editing & post" : s, href: "/#services" })),
  },
  {
    title: "Contact",
    links: [
      { label: site.email, href: `mailto:${site.email}` },
      { label: primaryCta.label, href: primaryCta.href },
    ],
  },
];

const linkClass = "block py-2 leading-normal text-body transition-colors duration-(--dur-fast) [overflow-wrap:anywhere] hover:text-accent";

/** Lockup, pitch and social tiles on the left; three titled link columns on the right. */
export function Footer() {
  return (
    <footer className="relative mt-[140px] overflow-x-clip border-t border-line-footer">
      {/* Soft glow behind the brand column. */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[34rem] w-[40rem] bg-[radial-gradient(closest-side,rgb(15_92_90/0.35),transparent)]" />

      <Container className="relative grid grid-cols-2 gap-x-8 gap-y-12 pt-20 md:grid-cols-3 lg:grid-cols-[1.7fr_0.8fr_1fr_1.35fr] lg:gap-x-12">
        <div className="col-span-full max-w-[25rem] lg:col-span-1 lg:pe-6">
          <Link href="/" aria-label={`${site.name}, home`} className="inline-block">
            <LogoLockup height={66} />
          </Link>
          <p className="mt-7 text-[17px] leading-[1.75] text-body">{site.tagline}</p>
          <ul className="mt-7 flex gap-3">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid size-14 place-items-center rounded-[16px] border border-accent/25 bg-accent/10 text-accent transition-colors duration-(--dur-fast) hover:border-accent hover:bg-accent hover:text-ink"
                >
                  <Icon name={s.icon} className="size-6" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="last:col-span-2 md:last:col-span-1">
            <h2 className="flex items-center gap-3 font-display text-small font-bold uppercase tracking-[0.18em] text-heading">
              <span aria-hidden="true" className="h-1 w-[22px] rounded-full bg-gradient-to-r from-accent to-brand" />
              {col.title}
            </h2>
            <ul className="mt-6">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith("mailto:") ? (
                    <a href={l.href} className={linkClass}>
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>

      <div aria-hidden="true" className="pointer-events-none mx-auto mt-16 w-[min(980px,88%)] opacity-[0.09] select-none">
        <LogoLockup className="h-auto w-full" />
      </div>
      <Container className="relative">
        <p className="border-t border-line-footer py-6 text-center text-[13px] text-body">
          © {site.year} {site.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
