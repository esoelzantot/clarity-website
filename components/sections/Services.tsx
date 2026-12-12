import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { LogoMark } from "@/components/ui/Logo";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { services } from "@/content/home";
import { TransitionLink } from "@/components/motion/TransitionLink";

/** Three service cards and a mint "See all services" card. Cards are centred and 400px tall. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="pb-(--section-y)">
      <Container>
        <SectionTitle
          id="services-title"
          index="02 / 05"
          label="Services"
          lines={services.title}
          aside={<p>{services.sub}</p>}
        />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((item, i) => (
            <li key={item.title} className="panel panel-hover flex min-h-[400px] flex-col items-center p-8 text-center">
              <span className="self-start text-label text-accent tabular-nums">{String(i + 1).padStart(2, "0")} —</span>
              <div className="grid flex-1 place-items-center py-6">
                {/* 68px icon tile on a faint circular ring */}
                <span className="relative grid size-[148px] place-items-center rounded-full border border-line">
                  <span className="grid size-[68px] place-items-center rounded-icon border border-line-accent bg-field text-accent">
                    <Icon name={item.icon} className="size-7" />
                  </span>
                </span>
              </div>
              <h3 className="font-display text-h3 text-heading">{item.title}</h3>
              <p className="mt-3 min-h-[4.65em] max-w-[26ch] text-small">{item.text}</p>
            </li>
          ))}

          <li className="flex">
            <TransitionLink
              href="/services"
              className="shape-panel panel-hover relative flex min-h-[400px] w-full flex-col items-center justify-end overflow-hidden border border-accent bg-accent p-8 text-center text-on-accent transition-[transform,background-color] duration-(--dur-base) ease-expo hover:bg-accent-hover"
            >
              <span aria-hidden="true" className="dot-field absolute inset-0" />
              <span className="relative grid size-[84px] place-items-center rounded-full bg-ink">
                <LogoMark className="w-9" sizes="36px" />
              </span>
              <span className="relative mt-8 font-display text-h3">{services.all.title}</span>
              <span className="relative mt-2 text-small font-medium">{services.all.text}</span>
            </TransitionLink>
          </li>
        </ul>
      </Container>
    </section>
  );
}
