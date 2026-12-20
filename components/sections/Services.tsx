import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { LogoMark } from "@/components/ui/Logo";
import { LogoButton } from "@/components/ui/LogoButton";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { services as copy } from "@/content/home";
import type { Service } from "@/lib/types";

const serviceIcon = (title: string): IconName => (/photo/i.test(title) ? "camera" : /video/i.test(title) ? "video" : "sliders");

/** Three service cards and a full-width mint "not sure" card. Each one leads to the brief form. */
export function Services({ index, total, items, eyebrow, lines, intro }: { index: number; total: number; items: Service[]; eyebrow: string; lines: readonly [string, string]; intro: string }) {
  return (
    <section id="services" aria-labelledby="services-title" className="pt-(--section-y)">
      <Container>
        <SectionTitle
          id="services-title"
          index={index}
          total={total}
          label={eyebrow}
          lines={lines}
          aside={intro}
        />
        <ul className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
          {items.map((item, i) => (
            <li key={item.title} className="flex">
              <Link href="/services" className="group tick-card surface-dots flex min-h-[400px] w-full flex-col px-[30px] pb-7 pt-[30px]">
                <LogoMark className="!absolute -bottom-[30px] -right-6 !z-0 w-[170px] opacity-[0.05]" sizes="170px" />
                <div className="mb-12 flex items-start justify-between">
                  <span className="icon-box grid size-14 place-items-center border border-line-icon bg-field text-accent">
                    <Icon name={serviceIcon(item.title)} className="size-[26px]" />
                  </span>
                  <span className="font-display text-[15px] font-bold tracking-[0.1em] text-accent">
                    {String(i + 1).padStart(2, "0")}
                    <span className="text-faded"> / {String(items.length).padStart(2, "0")}</span>
                  </span>
                </div>
                <h3 className="font-display text-[30px] font-bold leading-[1.1]">{item.title}</h3>
                <p className="mb-7 mt-3.5 text-[15px] leading-[1.6] text-body">{item.text}</p>
                <div className="mt-auto flex items-center justify-between text-small font-medium text-accent">
                  <span>Learn more</span>
                  <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-brand transition-transform duration-(--dur-base) group-hover:translate-x-1 group-hover:-rotate-10">
                    <LogoMark className="w-[18px]" sizes="18px" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
          <li className="col-span-full">
            <Link href="/contact" className="group tick-card block !border-accent bg-accent text-ink [--tick:rgb(3_20_17/0.55)]">
              <div className="flex flex-wrap items-center justify-between gap-5 px-11 py-9 max-md:px-8">
                <div>
                  <h3 className="font-display text-[clamp(28px,3.4vw,40px)] font-bold leading-[1.05] tracking-[-0.02em]">{copy.cta.title}</h3>
                  <p className="mt-1.5">{copy.cta.text}</p>
                </div>
                <LogoButton as="span" variant="dark">
                  {copy.cta.button}
                </LogoButton>
              </div>
            </Link>
          </li>
        </ul>
      </Container>
    </section>
  );
}
