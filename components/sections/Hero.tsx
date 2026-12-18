import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/Logo";
import { LogoButton } from "@/components/ui/LogoButton";
import { hero } from "@/content/home";
import { primaryCta } from "@/content/site";

/** Centred hero: tag, two-line h1, paragraph, two CTAs, then the showreel frame. */
export function Hero({ headline, intro }: { headline: string; intro: string }) {
  const { reel } = hero;
  const [first, ...rest] = headline.split("\n");
  return (
    <section aria-labelledby="hero-title" className="relative overflow-x-clip pt-[72px] max-md:pt-20">
      {/* Soft mint glow and the faint camera mark, partly off the right edge. */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 -top-[280px] -ml-[550px] h-[900px] w-[1100px] bg-[radial-gradient(closest-side,rgb(127_232_200/0.16),transparent)]" />
      <LogoMark className="pointer-events-none absolute -right-[110px] top-[60px] w-[540px] opacity-[0.05]" sizes="540px" />

      <Container className="relative text-center">
        <p className="tag">{hero.tag}</p>
        <h1 id="hero-title" className="mx-auto mt-7 max-w-[1100px] font-display text-[clamp(40px,6.4vw,84px)] font-bold leading-[0.95] tracking-[-0.04em]">
          {first}
          {rest.length > 0 && <span className="block text-accent">{rest.join(" ")}</span>}
        </h1>
        <p className="mx-auto mt-7 max-w-[560px] text-[19px] leading-[1.6] text-body">{intro}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <LogoButton href={primaryCta.href} variant="primary" size="xl">
            {primaryCta.label}
          </LogoButton>
          <LogoButton href="/work" size="xl">
            See our work
          </LogoButton>
        </div>

        <div className="surface-dots relative mt-[72px] aspect-[1640/624] min-h-[340px] overflow-hidden border border-line text-left max-md:aspect-[4/3] max-md:min-h-0">
          {reel.video ? (
            <video controls preload="none" poster={reel.poster} className="absolute inset-0 size-full object-cover">
              <source src={reel.video} />
            </video>
          ) : (
            <>
              <Image src={reel.poster} alt={reel.alt} fill priority sizes="(min-width: 1240px) 1176px, 100vw" className="object-cover max-md:object-contain max-md:p-[10%]" />
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgb(3_20_17/0)_60%,rgb(3_20_17/0.75))]" />
              <p className="absolute bottom-6 start-6 text-small font-medium text-soft">{reel.note}</p>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
