import type { Metadata } from "next";
import { ServiceRow } from "@/components/services/ServiceRow";
import { CtaSection } from "@/components/sections/CtaSection";
import { Process } from "@/components/sections/Process";
import { Container } from "@/components/ui/Container";
import { pageHeroes } from "@/content/page-heroes";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { serviceCategory } from "@/content/services";
import { getProjects, getServices } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description: "Photography, videography, editing and commercial content, planned, shot and finished under one roof.",
  path: "/services",
});

export default async function ServicesPage() {
  const [services, projects] = await Promise.all([getServices(), getProjects()]);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <>
      <Container>
        <PageHero content={pageHeroes.services} />
        <div id="all-services" className="scroll-mt-[100px]">
          <SectionTitle index="Services" label="What we make" lines={["Pick what", "you need."]} />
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
        <Process bare />
      </Container>
      <CtaSection />
    </>
  );
}
