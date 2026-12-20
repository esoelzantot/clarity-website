import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { process as stages } from "@/content/home";
import { cn } from "@/lib/cn";

type Props = { lines: readonly [string, string]; index?: number; total?: number; /** Inside a page that already has its own gutters, with the number row hidden. */ bare?: boolean };

/** Three stages on a timeline. */
export function Process({ lines, index = 0, total, bare }: Props) {
  const Wrap = bare ? "div" : Container;
  return (
    <section id={bare ? undefined : "process"} aria-labelledby="process-title" className="pt-(--section-y)">
      <Wrap>
        <SectionTitle id="process-title" index={index} total={total} label="How we work" lines={lines} aside={stages.sub} hideTop={bare} />
        <div className="relative mt-16">
          <div aria-hidden="true" className="absolute left-7 right-0 top-[27px] h-0.5 bg-[linear-gradient(90deg,var(--c-accent),var(--c-line))] max-md:hidden" />
          <ol className="relative grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-10">
            {stages.steps.map((step, i) => {
              const n = String(i + 1).padStart(2, "0");
              return (
                <li key={step.title}>
                  <span aria-hidden="true" className={cn("grid size-[60px] place-items-center rounded-full border-2 border-accent font-display text-[18px] font-bold", i === stages.steps.length - 1 ? "bg-accent text-ink" : "bg-canvas text-accent")}>
                    {n}
                  </span>
                  <p className="mb-2 mt-7 text-[13px] font-medium tracking-[0.2em] text-body">STAGE {n}</p>
                  <h3 className="font-display text-[44px] font-bold">{step.title}</h3>
                  <p className="mt-3 max-w-[320px] leading-[1.6] text-body">{step.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </Wrap>
    </section>
  );
}
