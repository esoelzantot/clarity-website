import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/Logo";
import { LogoButton } from "@/components/ui/LogoButton";
import { SectionHeading } from "@/components/ui/SectionTitle";
import { titleLines } from "@/lib/page-text";
import type { PageContent } from "@/lib/types";

/** One card, two columns: the pitch and email on the left, the project brief on the right. */
export function Contact({ email, content }: { email: string; content: PageContent }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative">
      <Container>
        <div className="tick-card surface-dots !border-0 grid grid-cols-[minmax(0,1fr)] gap-14 p-14 max-md:gap-8 max-md:p-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <LogoMark className="pointer-events-none !absolute -bottom-[90px] -left-[70px] !z-0 w-[300px] opacity-[0.05]" sizes="300px" />
          <div>
            <SectionHeading id="contact-title" lines={titleLines(content, "contact.formSection.titleLine1", "contact.formSection.titleLine2")} className="mt-9" />
            <p className="mb-8 mt-5 max-w-[400px] leading-[1.6] text-body">{content["contact.formSection.intro"]}</p>
            <LogoButton href={`mailto:${email}`} className="w-fit max-md:w-full max-md:text-[13px]">
              {email}
            </LogoButton>
          </div>
          <div id="brief" className="scroll-mt-[100px] border border-line-brief bg-brief">
            <div aria-hidden="true" className="film-bar" />
            <div className="px-8 pb-8 pt-7 max-md:p-[18px]">
              <ContactForm email={email} submitLabel={content["contact.formSection.submitButton"]} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
