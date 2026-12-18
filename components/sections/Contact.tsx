import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/Logo";
import { PageBackdrop } from "@/components/ui/PageBackdrop";
import { LogoButton } from "@/components/ui/LogoButton";
import { SectionHeading } from "@/components/ui/SectionTitle";

/** One card, two columns: the pitch and email on the left, the project brief on the right. */
export function Contact({ email }: { email: string }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative pt-14">
      <PageBackdrop className="-top-[180px]" markClassName="top-[60px]" />
      <Container>
        <div className="tick-card surface-dots !border-0 grid grid-cols-[minmax(0,1fr)] gap-14 p-14 max-md:gap-8 max-md:p-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <LogoMark className="pointer-events-none !absolute -bottom-[90px] -left-[70px] !z-0 w-[300px] opacity-[0.05]" sizes="300px" />
          <div>
            <SectionHeading id="contact-title" lines={["Tell us about", "your project."]} className="mt-9" />
            <p className="mb-8 mt-5 max-w-[400px] leading-[1.6] text-body">Tell us what you&apos;re making and we&apos;ll tell you how we&apos;d shoot it.</p>
            <LogoButton href={`mailto:${email}`} className="w-fit max-md:w-full max-md:text-[13px]">
              {email}
            </LogoButton>
          </div>
          <div className="border border-line-brief bg-brief">
            <div aria-hidden="true" className="film-bar" />
            <div className="px-8 pb-8 pt-7 max-md:p-[18px]">
              <ContactForm email={email} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
