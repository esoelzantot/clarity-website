import type { ReactNode } from "react";
import { PageBackdrop } from "@/components/ui/PageBackdrop";

type Props = { eyebrow: string; lines: readonly [string, string]; sub: string; actions: ReactNode; id?: string };

/** Top of an inner page: glow and faint camera mark behind, pill label, big two-line title, text, buttons. */
export function PageHero({ eyebrow, lines, sub, actions, id = "page-title" }: Props) {
  return (
    <div className="relative pb-[110px] pt-10 text-center max-sm:pb-[72px] max-sm:pt-6">
      <PageBackdrop />
      <p className="mb-7 inline-block rounded-full border border-line-frame px-[18px] py-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-accent">{eyebrow}</p>
      <h1 id={id} className="font-display text-[clamp(44px,8vw,104px)] font-bold leading-none tracking-[-0.02em]">
        {lines[0]}
        <span className="block text-accent">{lines[1]}</span>
      </h1>
      <p className="mx-auto mb-9 mt-7 max-w-[480px] text-[18px] leading-[1.7] text-body">{sub}</p>
      <div className="flex flex-wrap justify-center gap-3.5">{actions}</div>
    </div>
  );
}
