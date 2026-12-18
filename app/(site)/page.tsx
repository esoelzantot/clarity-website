import type { Metadata } from "next";
import { Brands } from "@/components/sections/Brands";
import { Contact } from "@/components/sections/Contact";
import { Feedback } from "@/components/sections/Feedback";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { Work } from "@/components/sections/Work";
import { showFeedback } from "@/content/feedback";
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
  // Section counters ("03 / 06") stay right when the feedback section is switched off.
  const total = showFeedback ? 6 : 5;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Brands index={1} total={total} />
      <Work index={2} total={total} />
      <Services index={3} total={total} />
      <Process index={4} total={total} />
      <Stats />
      {showFeedback && <Feedback index={5} total={total} />}
      <Contact index={total} total={total} />
    </>
  );
}
