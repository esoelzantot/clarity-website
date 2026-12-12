import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { process } from "@/content/home";
import { cn } from "@/lib/cn";

/** Three stages on a horizontal timeline: a mint-to-dark line through numbered circles. The line is hidden on mobile. */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="pb-(--section-y)">
      <Container>
        <SectionTitle
          id="process-title"
          index="03 / 05"
          label="How we work"
          lines={process.title}
          aside={<p>{process.sub}</p>}
        />

        <ol className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          <span
            aria-hidden="true"
            className="absolute start-7 end-0 top-[27px] hidden h-0.5 bg-gradient-to-r from-accent to-line md:block"
          />
          {process.steps.map((step, i) => {
            const last = i === process.steps.length - 1;
            return (
              <li key={step.title} className="relative">
                <span
                  className={cn(
                    "relative grid size-14 place-items-center rounded-full border font-display text-h4 tabular-nums",
                    last ? "border-accent bg-accent text-on-accent" : "border-accent bg-canvas text-accent",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-6 text-label uppercase text-muted">Stage {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-h2 text-heading">{step.title}</h3>
                <p className="mt-3 max-w-[30ch] text-body">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
