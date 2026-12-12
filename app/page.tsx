import type { Metadata } from "next";
import { Brands } from "@/components/sections/Brands";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { Work } from "@/components/sections/Work";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — Photography and video production` },
  alternates: { canonical: "/" },
};

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description: site.description,
  email: site.email,
  url: baseUrl,
  logo: `${baseUrl}/brand/tile.png`,
  // TODO: REPLACE — add real sameAs profile links.
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Brands />
      <Work />
      <Services />
      <Process />
      <Stats />
      <Testimonials />
      <Contact />
    </>
  );
}
