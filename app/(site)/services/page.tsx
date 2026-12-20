import type { Metadata } from "next";
import { ServiceRow } from "@/components/services/ServiceRow";
import { CtaSection } from "@/components/sections/CtaSection";
import { Process } from "@/components/sections/Process";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { heroFor, titleLines } from "@/lib/page-text";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { serviceCategory } from "@/content/services";
import { getPageContent, getProjects, getServices } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description: "Photography, videography, editing and commercial content, planned, shot and finished under one roof.",
  path: "/services",
});

export default async function ServicesPage() {
  const [services, projects, content] = await Promise.all([getServices(), getProjects(), getPageContent()]);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <>
      <Container>
        <PageHero content={heroFor(content, "services")} />
        <div id="all-services" className="scroll-mt-[100px]">
          <SectionTitle index="Services" label={content["services.servicesSection.eyebrow"]} lines={titleLines(content, "services.servicesSection.titleLine1", "services.servicesSection.titleLine2")} />
        </div>
        {services.map((s, i) => {
          const category = serviceCategory[s.title];
          const project = category ? projects.find((p) => p.category === category && !p.placeholder) : undefined;
          return (
            <ServiceRow
              key={s.id}
              number={`${pad(i + 1)} / ${pad(services.length)}`}
              title={s.title}
              text={s.text}
              items={s.items}
              image={s.image}
              flip={i % 2 === 1}
              ask
              related={project && { title: project.title, href: `/work/${project.slug}` }}
            />
          );
        })}
        <Process bare lines={titleLines(content, "services.process.titleLine1", "services.process.titleLine2")} />
      </Container>
      <CtaSection />
    </>
  );
}
