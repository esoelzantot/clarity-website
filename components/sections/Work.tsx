import { WorkFrame } from "@/components/media/WorkFrame";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { work } from "@/content/home";
import { projects } from "@/content/projects";

/** Perforation divider, then the work grid: one large frame and two stacked ones. */
export function Work() {
  const [first, second, third] = projects;
  return (
    <section id="work" aria-labelledby="work-title" className="pb-(--section-y)">
      <div aria-hidden="true" className="perf mb-(--section-y)" />
      <Container>
        <SectionTitle
          id="work-title"
          index="01 / 05"
          label="Work"
          lines={work.title}
          aside={
            <Button href="/work" variant="outline">
              View all projects
            </Button>
          }
        />
        <div className="mt-14 grid gap-x-6 gap-y-12 lg:grid-cols-3 lg:grid-rows-2">
          <WorkFrame project={first} index={1} total={3} large className="lg:col-span-2 lg:row-span-2" />
          <WorkFrame project={second} index={2} total={3} />
          <WorkFrame project={third} index={3} total={3} />
        </div>
      </Container>
    </section>
  );
}
