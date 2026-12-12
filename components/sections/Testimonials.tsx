import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { testimonials } from "@/content/home";

/** Three quote cards. Below lg they become a swipe row. TODO: REPLACE the placeholder quotes and names. */
export function Testimonials() {
  const total = String(testimonials.items.length).padStart(2, "0");
  return (
    <section aria-labelledby="voices-title" className="pb-(--section-y)">
      <Container>
        <SectionTitle id="voices-title" index="04 / 05" label="Testimonials" lines={testimonials.title} />

        <ul className="no-scrollbar -mx-(--gutter) mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-(--gutter) pb-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
          {testimonials.items.map((t, i) => (
            <li key={i} className="panel panel-hover flex w-[85%] shrink-0 snap-start flex-col p-8 sm:w-[60%] lg:w-auto">
              <p className="text-label text-muted tabular-nums">
                {String(i + 1).padStart(2, "0")} / {total}
              </p>
              <span aria-hidden="true" className="mt-6 block font-display text-[5rem] leading-[0.6] text-accent">“</span>
              <blockquote className="mt-4 flex-1 text-lead text-heading">{t.quote}</blockquote>
              <footer className="mt-8 border-t border-line pt-5">
                <p className="font-display text-h4 text-heading">{t.name}</p>
                <p className="mt-1 text-small text-muted">{t.role}</p>
              </footer>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
