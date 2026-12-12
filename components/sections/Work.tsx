import { WorkFrame } from "@/components/media/WorkFrame";
import { Container } from "@/components/ui/Container";
import { LogoButton } from "@/components/ui/LogoButton";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { projects } from "@/content/projects";

/** One large tile beside two small ones. */
export function Work({ index, total }: { index: number; total: number }) {
  const [featured, ...rest] = projects;
  return (
    <>
      <Container className="mt-24 px-8 md:px-8">
        <div aria-hidden="true" className="perf" />
      </Container>
      <section id="work" aria-labelledby="work-title" className="pt-(--section-y)">
        <Container>
          <SectionTitle
            id="work-title"
            index={index}
            total={total}
            label="Selected work"
            lines={["A showcase of", "our recent work."]}
            aside={<LogoButton href="/#work">View all projects</LogoButton>}
          />
          <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
            <WorkFrame project={featured} index={1} total={projects.length} large className="md:col-span-2" />
            <div className="flex flex-col gap-6">
              {rest.map((p, i) => (
                <WorkFrame key={p.slug} project={p} index={i + 2} total={projects.length} />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
