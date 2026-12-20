import type { Metadata } from "next";
import { BrandCard } from "@/components/brands/BrandCard";
import { ServiceRow } from "@/components/services/ServiceRow";
import { CtaSection } from "@/components/sections/CtaSection";
import { Stats } from "@/components/sections/Stats";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { StoryCards } from "@/components/work/StoryCards";
import { aboutStages, aboutValues } from "@/content/stories";
import { getBrands, getPageContent } from "@/lib/data";
import { heroFor, titleLines } from "@/lib/page-text";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "A photography and video production studio. Images and films made with craft and a cinematic eye.",
  path: "/about",
});

export default async function AboutPage() {
  const [content, brands] = await Promise.all([getPageContent(), getBrands()]);
  const values = aboutValues.map((v, i) => ({ ...v, title: content[`about.values.value${i + 1}Title`], text: content[`about.values.value${i + 1}Text`] }));
  const stages = aboutStages.map((s, i) => ({ ...s, text: content[`about.howWeWork.${["plan", "shoot", "finish"][i]}Text`] }));
  const gap = "mt-[120px] max-[860px]:mt-20";
  return (
    <>
      <Container>
        <PageHero content={heroFor(content, "about")} />
        <SectionTitle className={gap} index="01" label={content["about.values.eyebrow"]} lines={titleLines(content, "about.values.titleLine1", "about.values.titleLine2")} />
        <StoryCards items={values} />

        <SectionTitle className={gap} index="02" label={content["about.howWeWork.eyebrow"]} lines={titleLines(content, "about.howWeWork.titleLine1", "about.howWeWork.titleLine2")} />
        <div className="[&_article]:mt-14">
          {stages.map((stage, i) => (
            <ServiceRow key={stage.title} number={`Stage ${String(i + 1).padStart(2, "0")} / 03`} title={stage.title} text={stage.text} items={stage.items} flip={i % 2 === 1} />
          ))}
        </div>

        <Stats content={content} bare />

        {brands.length > 0 && (
          <>
            <SectionTitle className={gap} index="03" label={content["about.brandsSection.eyebrow"]} lines={titleLines(content, "about.brandsSection.titleLine1", "about.brandsSection.titleLine2")} />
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
