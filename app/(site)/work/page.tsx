import type { Metadata } from "next";
import { CtaSection } from "@/components/sections/CtaSection";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectBrowser } from "@/components/work/ProjectBrowser";
import { getPageContent, getProjects } from "@/lib/data";
import { heroFor, titleLines } from "@/lib/page-text";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description: "Films, photography and campaigns Clarity Media Production has planned, shot and finished.",
  path: "/work",
});

export default async function WorkPage() {
  const [projects, content] = await Promise.all([getProjects(), getPageContent()]);
  return (
    <>
      <Container>
        <PageHero content={heroFor(content, "work")} />
        <div id="all-projects" className="scroll-mt-[100px]">
          <SectionTitle index="Work" label={content["work.projectsSection.eyebrow"]} lines={titleLines(content, "work.projectsSection.titleLine1", "work.projectsSection.titleLine2")} aside={content["work.projectsSection.intro"]} />
        </div>
        <ProjectBrowser projects={projects} />
      </Container>
      <CtaSection />
    </>
  );
}
