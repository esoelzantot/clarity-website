import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/Logo";
import { LogoButton } from "@/components/ui/LogoButton";
import { SectionHeading, SectionTop } from "@/components/ui/SectionTitle";
import { getPageContent } from "@/lib/data";
import { titleLines } from "@/lib/page-text";

/** The closing call to action on Home and the inner pages. The contact form itself lives on /contact. */
export async function CtaSection({ index, total }: { index?: number; total?: number }) {
  const c = await getPageContent();
  return (
    <section id="cta" aria-labelledby="cta-title" className="py-[140px] max-md:pb-[90px] max-md:pt-20">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[80px_8px_80px_8px] border-[1.5px] border-transparent px-10 pb-24 pt-10 text-center [background:radial-gradient(ellipse_at_50%_110%,rgb(127_232_200/0.2),transparent_62%)_padding-box,linear-gradient(160deg,#0c2c24,#061a15_70%)_padding-box,linear-gradient(135deg,var(--c-accent),var(--c-line-field)_30%,var(--c-line-card-dim)_70%,var(--c-accent))_border-box] max-md:rounded-[48px_6px_48px_6px] max-md:px-4 max-md:pb-14 max-md:pt-6">
          <LogoMark className="pointer-events-none !absolute -bottom-[60px] -left-[70px] -z-10 w-[320px] opacity-[0.06]" sizes="320px" />
          <SectionTop index={index ?? 0} total={total} label="Contact" hidden={index === undefined} className="px-6 max-md:px-0" />
          <p className="mb-5 mt-[72px] text-[13px] font-medium uppercase tracking-[0.32em] text-body max-md:mt-12">{c["home.callToAction.eyebrow"]}</p>
          <SectionHeading id="cta-title" lines={titleLines(c, "home.callToAction.titleLine1", "home.callToAction.titleLine2")} className="!text-[clamp(44px,8.5vw,112px)] !leading-none" />
          <p className="mx-auto mb-10 mt-7 max-w-[440px] text-[17px] leading-[1.7] text-body">{c["home.callToAction.text"]}</p>
          <LogoButton href="/contact" variant="primary">
            {c["home.callToAction.button"]}
          </LogoButton>
        </div>
      </Container>
    </section>
  );
}
