import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/Logo";
import { LogoButton } from "@/components/ui/LogoButton";
import { SectionHeading, SectionTop } from "@/components/ui/SectionTitle";
import { site } from "@/content/site";

/** One card, two columns: the pitch and email on the left, the project brief on the right. */
export function Contact({ index, total }: { index: number; total: number }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-(--section-y)">
      <Container>
        <div className="card surface-dots !border-0 grid grid-cols-[minmax(0,1fr)] gap-14 p-14 max-md:gap-8 max-md:p-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <LogoMark className="pointer-events-none !absolute -bottom-[90px] -left-[70px] !z-0 w-[300px] opacity-[0.05]" sizes="300px" />
          <div>
            <SectionTop index={index} total={total} label="Contact" />
            <SectionHeading id="contact-title" lines={["Have a story", "to tell?"]} className="mt-9" />
            <p className="mb-8 mt-5 max-w-[400px] leading-[1.6] text-body">Tell us what you&apos;re making and we&apos;ll tell you how we&apos;d shoot it.</p>
            <LogoButton href={`mailto:${site.email}`} className="w-fit max-md:w-full max-md:text-[13px]">
              {site.email}
            </LogoButton>
          </div>
          <div className="border border-line-brief bg-brief">
            <div aria-hidden="true" className="clap" />
            <div className="px-8 pb-8 pt-7 max-md:p-[18px]">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
