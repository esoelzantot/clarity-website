import { LogoMark } from "@/components/ui/Logo";
import type { Feedback } from "@/content/feedback";

/** One review: quote tab, stars, the words, and who said them. */
export function FeedbackCard({ item }: { item: Feedback }) {
  return (
    <figure className="leaf lift isolate flex flex-col px-[30px] pb-7 pt-9 transition-transform duration-(--dur-base) hover:-translate-y-1">
      <span aria-hidden="true" className="absolute right-0 top-0 grid h-[60px] w-16 place-items-center rounded-[0_4px_0_22px] bg-brand">
        <LogoMark className="w-[30px]" sizes="30px" />
      </span>
      <LogoMark className="pointer-events-none !absolute -right-[34px] bottom-[54px] -z-10 w-[170px] opacity-[0.06]" sizes="170px" />

      <div role="img" aria-label={`Rating: ${item.rating} out of 5`} className="text-base tracking-[4px] text-accent">
        {"★".repeat(item.rating)}
      </div>
      <blockquote className="mb-7 mt-[18px] flex-1 text-[17px] leading-[1.7]">{item.quote}</blockquote>
      <figcaption className="relative flex items-center gap-3.5 pt-7 before:absolute before:inset-x-0 before:top-0 before:h-[7px] before:bg-[repeating-linear-gradient(90deg,var(--c-line-field)_0_10px,transparent_10px_18px)]">
        <span aria-hidden="true" className="avatar-frame grid size-[52px] shrink-0 place-items-center font-bold">
          {item.name.charAt(0)}
        </span>
        <span>
          <b className="block text-[15px]">{item.name}</b>
          <small className="text-[13px] text-accent">{item.role}</small>
        </span>
      </figcaption>
    </figure>
  );
}
