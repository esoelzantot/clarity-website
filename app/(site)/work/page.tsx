import type { Metadata } from "next";
import { CtaSection } from "@/components/sections/CtaSection";
import { Container } from "@/components/ui/Container";
import { pageHeroes } from "@/content/page-heroes";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectBrowser } from "@/components/work/ProjectBrowser";
import { getProjects } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description: "Films, photography and campaigns Clarity Media Production has planned, shot and finished.",
  path: "/work",
});

export default async function WorkPage() {
  const projects = await getProjects();
  return (
    <>
      <Container>
        <PageHero content={pageHeroes.work} />
        <div id="all-projects" className="scroll-mt-[100px]">
          <SectionTitle index="Work" label="All projects" lines={["All our", "projects."]} aside="Filter by the kind of work you need." />
        </div>
        <ProjectBrowser projects={projects} />
      </Container>
      <CtaSection />
    </>
  );
}
