import type { Metadata } from "next";
import { BrandCard } from "@/components/brands/BrandCard";
import { ServiceRow } from "@/components/services/ServiceRow";
import { CtaSection } from "@/components/sections/CtaSection";
import { Stats } from "@/components/sections/Stats";
import { Container } from "@/components/ui/Container";
import { LogoButton } from "@/components/ui/LogoButton";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { StoryCards } from "@/components/work/StoryCards";
import { aboutStages, aboutValues } from "@/content/stories";
import { getBrands, getPageContent } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "A photography and video production studio. Images and films made with craft and a cinematic eye.",
  path: "/about",
});

export default async function AboutPage() {
  const [content, brands] = await Promise.all([getPageContent(), getBrands()]);
  const [first, ...rest] = content.aboutHeadline.split("\n");
  const gap = "mt-[120px] max-[860px]:mt-20";
  return (
    <>
      <Container className="pt-10 max-md:pt-20">
        <PageHero
          chips={["One team", "Plan it", "Shoot it", "Finish it"]}
          scene="Scene 04 · About"
          eyebrow="About us"
          lines={[first, rest.join(" ")]}
          sub="A photography and video production studio. Images and films made with craft and a cinematic eye."
          actions={
            <>
              <LogoButton href="/contact" variant="primary">
                Start a project
              </LogoButton>
              <LogoButton href="/work">See our work</LogoButton>
            </>
          }
        />
        <SectionTitle className={gap} index="01" label="Who we are" lines={["What we", "stand for."]} />
        <StoryCards items={aboutValues} />

        <SectionTitle className={gap} index="02" label="How we work" lines={["Plan it. Shoot it.", "Finish it."]} />
        <div className="[&_article]:mt-14">
          {aboutStages.map((stage, i) => (
            <ServiceRow key={stage.title} number={`Stage ${String(i + 1).padStart(2, "0")} / 03`} title={stage.title} text={stage.text} items={stage.items} flip={i % 2 === 1} />
          ))}
        </div>

        <Stats content={content} bare />

        {brands.length > 0 && (
          <>
            <SectionTitle className={gap} index="03" label="Our clients" lines={["Brands we’ve", "worked with."]} />
            <ul className="mt-11 grid grid-cols-5 gap-[18px] max-[860px]:grid-cols-2">
              {brands.map((b) => (
                <BrandCard key={b.id} brand={b} compact />
              ))}
            </ul>
          </>
        )}
      </Container>
      <CtaSection />
    </>
  );
}
