import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { socialLinks } from "@/content/site";
import { getServices, getSettings } from "@/lib/data";

/** Published edits show within five minutes by themselves, and straight away when the dashboard saves. */
export const revalidate = 300;

/** The public website: skip link, header, page, footer. */
export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);
  const socials = socialLinks(settings);
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-(--z-menu) -translate-y-24 rounded-full bg-accent px-5 py-3 text-small font-medium text-on-accent focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header email={settings.contactEmail} socials={socials} />
      <main id="main" className="flex-1 overflow-x-clip">
        {children}
      </main>
      <Footer email={settings.contactEmail} socials={socials} services={services} />
    </>
  );
}
