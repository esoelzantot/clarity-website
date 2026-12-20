import type { Metadata } from "next";
import { Brands } from "@/components/sections/Brands";
import { CtaSection } from "@/components/sections/CtaSection";
import { Feedback } from "@/components/sections/Feedback";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { Work } from "@/components/sections/Work";
import { getBrands, getFeedback, getPageContent, getProjects, getServices, getSettings } from "@/lib/data";
import { titleLines } from "@/lib/page-text";
import { pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site-url";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return pageMetadata({ title: { absolute: `${s.siteTitle} — Photography and video production` }, description: s.metaDescription, path: "/" });
}

export default async function Home() {
  const [content, settings, brands, projects, services, feedback] = await Promise.all([
    getPageContent(), getSettings(), getBrands(), getProjects(), getServices(), getFeedback(),
  ]);
  const baseUrl = siteUrl;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.siteTitle,
    description: settings.metaDescription,
    email: settings.contactEmail,
    ...(settings.phone && { telephone: settings.phone }),
    url: baseUrl,
    logo: `${baseUrl}/brand/tile.png`,
    ...(settings.instagram && { sameAs: [settings.instagram] }),
  };
  // Section counters ("03 / 06") stay right when a section has nothing to show.
  const shown = [brands.length > 0, projects.length > 0, services.length > 0, true, feedback.length > 0];
  const total = shown.filter(Boolean).length + 1;
  let n = 0;
  const next = (on: boolean) => (on ? ++n : 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero lines={titleLines(content, "home.hero.headlineLine1", "home.hero.headlineLine2")} intro={content["home.hero.intro"]} primary={content["home.hero.primaryButton"]} secondary={content["home.hero.secondaryButton"]} />
      {brands.length > 0 && <Brands index={next(true)} total={total} brands={brands} eyebrow={content["home.brandsSection.eyebrow"]} lines={titleLines(content, "home.brandsSection.titleLine1", "home.brandsSection.titleLine2")} />}
      <Work index={next(projects.length > 0)} total={total} projects={projects} eyebrow={content["home.selectedWork.eyebrow"]} lines={titleLines(content, "home.selectedWork.titleLine1", "home.selectedWork.titleLine2")} />
      {services.length > 0 && <Services index={next(true)} total={total} items={services.slice(0, 3)} eyebrow={content["home.servicesSection.eyebrow"]} lines={titleLines(content, "home.servicesSection.titleLine1", "home.servicesSection.titleLine2")} intro={content["home.servicesSection.intro"]} />}
      <Process index={next(true)} total={total} lines={titleLines(content, "home.processAndStats.titleLine1", "home.processAndStats.titleLine2")} />
      <Stats content={content} />
      {feedback.length > 0 && <Feedback index={next(true)} total={total} items={feedback} eyebrow={content["home.clientFeedbackSection.eyebrow"]} lines={titleLines(content, "home.clientFeedbackSection.titleLine1", "home.clientFeedbackSection.titleLine2")} />}
      <CtaSection index={total} total={total} />
    </>
  );
}
