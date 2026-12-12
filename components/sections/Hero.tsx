import Image from "next/image";
import { PlayReelPill, ReelProvider, WatchReelButton } from "@/components/media/ReelDialog";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/Logo";
import { hero } from "@/content/home";
import { primaryCta } from "@/content/site";

/** Centred hero: tag, two-line h1, paragraph, two CTAs, then the showreel frame. */
export function Hero() {
  return (
    <ReelProvider src={hero.reel}>
      <section aria-labelledby="hero-title" className="relative overflow-x-clip pb-(--section-y) pt-20 md:pt-28">
        {/* Soft mint glow and the faint camera mark, partly off the right edge. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[44rem]" style={{ background: "var(--g-hero-glow)" }} />
        <LogoMark className="pointer-events-none absolute -right-32 top-10 hidden w-[34rem] opacity-[0.05] md:block" sizes="544px" />

        <Container className="relative">
          <div className="mx-auto flex max-w-[64rem] flex-col items-center text-center">
            <p className="rise inline-flex items-center gap-2 rounded-full border border-line-accent bg-surface/60 px-4 py-2 text-small text-heading">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {hero.tag}
            </p>

            <h1 id="hero-title" className="rise mt-8 font-display text-hero text-heading" style={{ "--d": "0.08s" } as React.CSSProperties}>
              <span className="block">{hero.lines[0]}</span>
              <span className="block text-accent">{hero.lines[1]}</span>
            </h1>

            <p className="rise mt-8 max-w-[44ch] text-lead" style={{ "--d": "0.16s" } as React.CSSProperties}>
              {hero.sub}
            </p>

            <div className="rise mt-10 flex flex-wrap items-center justify-center gap-4" style={{ "--d": "0.24s" } as React.CSSProperties}>
              <Button href={primaryCta.href} size="xl">
                {primaryCta.label}
              </Button>
              <WatchReelButton />
            </div>
          </div>

          <div className="rise relative mt-16 md:mt-20" style={{ "--d": "0.34s" } as React.CSSProperties}>
            <div className="relative aspect-[1640/624] overflow-hidden rounded-card border border-line bg-surface">
              <Image
                src="/brand/cover.webp"
                alt="Clarity Media Production: studio lockup with a film strip, a light stand and a tripod." /* TODO: REPLACE with the showreel poster */
                fill
                priority
                sizes="(min-width: 1240px) 1176px, 100vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-canvas/85 via-canvas/10 to-transparent" />
              <div className="absolute bottom-4 start-4 md:bottom-6 md:start-6">
                <PlayReelPill />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </ReelProvider>
  );
}
