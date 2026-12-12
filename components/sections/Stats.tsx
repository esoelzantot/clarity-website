import { CountUp } from "@/components/motion/CountUp";
import { Container } from "@/components/ui/Container";
import { stats } from "@/content/home";

/** Four borderless cards with large mint numbers. TODO: REPLACE the figures with real ones. */
export function Stats() {
  return (
    <section aria-label="Studio in numbers" className="pb-(--section-y)">
      <Container>
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="panel panel-flat flex flex-col p-8">
              <dt className="order-2 mt-3 text-body">{s.label}</dt>
              <dd className="font-display text-stat text-accent">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
