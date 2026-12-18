import type { Metadata } from "next";
import { CtaSection } from "@/components/sections/CtaSection";
import { Container } from "@/components/ui/Container";
import { LogoButton } from "@/components/ui/LogoButton";
import { PageHero } from "@/components/ui/PageHero";
import { ScrollButton } from "@/components/ui/ScrollButton";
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
      <Container className="pt-[72px] max-md:pt-20">
        <PageHero
          chips={["Events", "Videography", "Photography", "Commercial"]}
          scene="Scene 02 · Work"
          eyebrow="Our work"
          lines={["Every frame,", "every story."]}
          sub="Films, photography and campaigns we have planned, shot and finished."
          actions={
            <>
              <LogoButton href="/contact" variant="primary">
                Start a project
              </LogoButton>
              <ScrollButton target="all-projects">Browse projects</ScrollButton>
            </>
          }
        />
        <div id="all-projects" className="scroll-mt-[100px]">
          <SectionTitle index="Work" label="All projects" lines={["All our", "projects."]} aside="Filter by the kind of work you need." />
        </div>
        <ProjectBrowser projects={projects} />
      </Container>
      <CtaSection />
    </>
  );
}
