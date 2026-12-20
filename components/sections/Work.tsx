import { WorkFrame } from "@/components/media/WorkFrame";
import { Container } from "@/components/ui/Container";
import { LogoButton } from "@/components/ui/LogoButton";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { Project } from "@/lib/types";

/** Home: the first project large, the next two small beside it. */
export function Work({ index, total, projects, eyebrow, lines }: { index: number; total: number; projects: Project[]; eyebrow: string; lines: readonly [string, string] }) {
  const [featured, ...rest] = projects.slice(0, 3);
  if (!featured) return null;
  return (
    <>
      <Container className="mt-24 px-8 md:px-8">
        <div aria-hidden="true" className="perf" />
      </Container>
      <section id="work" aria-labelledby="work-title" className="pt-(--section-y)">
        <Container>
          <SectionTitle id="work-title" index={index} total={total} label={eyebrow} lines={lines} aside={<LogoButton href="/work">View all projects</LogoButton>} />
          <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
            <WorkFrame project={featured} index={1} total={Math.min(projects.length, 3)} variant="feature" className="md:col-span-2" />
            <div className="flex flex-col gap-6">
              {rest.map((p, i) => (
                <WorkFrame key={p.id} project={p} index={i + 2} total={Math.min(projects.length, 3)} variant="compact" />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
