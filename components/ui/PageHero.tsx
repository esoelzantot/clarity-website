import type { ReactNode } from "react";
import { LogoMark } from "@/components/ui/Logo";
import { PageBackdrop } from "@/components/ui/PageBackdrop";

type Props = {
  eyebrow: string;
  lines: readonly [string, string];
  sub: string;
  actions: ReactNode;
  /** Four short labels floating around the viewfinder. */
  chips: readonly [string, string, string, string];
  /** Bottom caption of the viewfinder, e.g. "Scene 02 · Work". */
  scene: string;
  id?: string;
};

const chip =
  "absolute inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line-frame bg-pill px-3.5 py-2 text-[12px] font-medium text-soft shadow-[0_8px_24px_rgb(0_0_0/0.35)] before:size-1.5 before:rounded-full before:bg-accent before:content-['']";
const bracket = "absolute size-[26px] border-accent/70";

/** Top of an inner page: text on the start side, a camera viewfinder frame with floating labels on the other. */
export function PageHero({ eyebrow, lines, sub, actions, chips, scene, id = "page-title" }: Props) {
  return (
    <div className="relative grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-start gap-x-12 gap-y-14 pb-[110px] pt-6 max-[900px]:grid-cols-1 max-sm:pb-[72px]">
      <PageBackdrop />
      <div className="pt-2">
        <p className="mb-7 inline-block rounded-full border border-line-frame px-[18px] py-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-accent">{eyebrow}</p>
        <h1 id={id} className="font-display text-[clamp(40px,5.6vw,80px)] font-bold leading-[1.05] tracking-[-0.03em]">
          {lines[0]}
          <span className="block text-accent">{lines[1]}</span>
        </h1>
        <p className="mb-9 mt-7 max-w-[440px] text-[18px] leading-[1.7] text-body">{sub}</p>
        <div className="flex flex-wrap gap-3.5">{actions}</div>
      </div>

      <div aria-hidden="true" className="relative mx-auto w-full max-w-[500px] max-[900px]:max-w-[420px]">
        <div className="relative aspect-[500/630] overflow-hidden rounded-br-[64px] border border-line-frame bg-[radial-gradient(rgb(127_232_200/0.13)_1px,transparent_1.5px),radial-gradient(120%_90%_at_50%_45%,#0f4a3d,#0a2f27_55%,#071e19)] bg-[length:22px_22px,100%_100%] max-[900px]:aspect-[4/4.6]">
          <span className={`${bracket} start-6 top-6 border-s-2 border-t-2`} />
          <span className={`${bracket} end-6 top-6 border-e-2 border-t-2`} />
          <span className={`${bracket} bottom-9 start-6 border-b-2 border-s-2`} />
          <span className={`${bracket} bottom-9 end-6 border-b-2 border-e-2`} />

          <p className="absolute start-[64px] top-[29px] flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-soft">
            <span className="size-1.5 rounded-full bg-[#ff6b5b]" />
            Rec
          </p>
          <p className="absolute end-[64px] top-[29px] tabular-nums text-[11px] tracking-[0.08em] text-accent">00:00:01:17</p>

          <div className="absolute left-1/2 top-1/2 grid size-[62%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line-frame/70">
            <LogoMark className="w-[38%]" sizes="220px" />
          </div>

          <p className="absolute inset-x-0 bottom-[42px] text-center text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{scene}</p>
          <div className="absolute inset-x-0 bottom-0 h-[10px] bg-[repeating-linear-gradient(90deg,var(--c-line-icon)_0_10px,transparent_10px_32px)] opacity-60" />
        </div>

        <span className={`${chip} -top-3.5 end-[8%]`}>{chips[0]}</span>
        <span className={`${chip} start-[-3%] top-[22%]`}>{chips[1]}</span>
        <span className={`${chip} -end-[3%] top-[41%]`}>{chips[2]}</span>
        <span className={`${chip} bottom-[14%] start-[6%]`}>{chips[3]}</span>
      </div>
    </div>
  );
}
