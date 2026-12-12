import { ContactForm } from "@/components/forms/ContactForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/Logo";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { contact } from "@/content/home";
import { site } from "@/content/site";

/** One borderless card, two columns: the pitch and email on the left, the form on the right. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="pb-(--section-y)">
      <div aria-hidden="true" className="perf mb-(--section-y)" />
      <Container>
        <div className="panel panel-flat relative overflow-hidden p-8 md:p-14">
          <LogoMark className="pointer-events-none absolute -bottom-20 -end-16 w-[26rem] opacity-[0.05]" sizes="416px" />
          <div className="relative grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
            <div className="flex flex-col justify-between gap-10">
              <SectionTitle id="contact-title" index="05 / 05" label="Contact" lines={contact.title} />
              <div>
                <p className="max-w-[34ch] text-lead">{contact.sub}</p>
                <Button href={`mailto:${site.email}`} aria-label={`Email us at ${site.email}`} className="mt-8 max-w-full">
                  {/* The full address does not fit a 360px card; the footer carries it in full. */}
                  <span className="sm:hidden">Email us</span>
                  <span className="hidden sm:inline">{site.email}</span>
                </Button>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
