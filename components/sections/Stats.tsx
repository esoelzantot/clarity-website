import { Container } from "@/components/ui/Container";
import { stats } from "@/content/home";

const plus = "absolute -left-1.5 text-[20px] font-light leading-none text-accent";

/** Four figures in a ruled strip with "+" marks on the joints. */
export function Stats() {
  return (
    <section aria-label="Studio in numbers" className="pt-[100px] max-md:pt-20">
      <Container>
        <dl className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] border-y border-line bg-[radial-gradient(rgb(127_232_200/0.11)_1px,transparent_1.3px)] bg-[length:16px_16px]">
          {stats.map((s, i) => (
            <div key={s.label} className="relative flex flex-col px-7 py-11 [&+&]:border-l [&+&]:border-line">
              <span aria-hidden="true" className={`${plus} -top-[11px]`}>+</span>
              <span aria-hidden="true" className={`${plus} -bottom-[11px]`}>+</span>
              <span aria-hidden="true" className="mb-7 text-[11px] font-medium tracking-[0.2em] text-field-label">
                {String(i + 1).padStart(2, "0")}
              </span>
              <dt className="order-last mt-3.5 text-body">{s.label}</dt>
              <dd className="font-display text-[clamp(56px,7vw,96px)] font-bold leading-none tracking-[-0.04em] max-md:text-[56px]">
                {s.value}
                <span className="text-accent">+</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
