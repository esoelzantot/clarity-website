import Link from "next/link";
import { ViewFrame } from "@/components/media/ViewFrame";
import { LogoMark } from "@/components/ui/Logo";
import { LogoButton } from "@/components/ui/LogoButton";
import { RemoteImage } from "@/components/ui/RemoteImage";
import { cn } from "@/lib/cn";

type Props = {
  number: string;
  title: string;
  text: string;
  items: readonly string[];
  image?: string;
  /** Visual first (odd/even alternation). */
  flip?: boolean;
  /** Primary button, when the row is a service. */
  ask?: boolean;
  related?: { title: string; href: string };
};

/** Text on one side, a viewfinder frame on the other. Used for services and for the stages on About. */
export function ServiceRow({ number, title, text, items, image, flip, ask, related }: Props) {
  return (
    <article className="mt-20 grid grid-cols-2 items-center gap-12 max-[860px]:mt-16 max-[860px]:grid-cols-1 max-[860px]:gap-7">
      <div className={cn(flip && "order-2 max-[860px]:order-none")}>
        <span className="text-[13px] font-semibold text-accent">{number}</span>
        <h3 className="mb-4 mt-3 font-display text-[clamp(30px,4vw,48px)] font-bold leading-[1.1]">{title}</h3>
        <p className="text-[17px] leading-[1.7] text-body">{text}</p>
        <ul className="mb-8 mt-7 grid grid-cols-2 gap-x-5 max-[860px]:grid-cols-1">
          {items.map((item) => (
            <li key={item} className="border-b border-line py-[13px] text-[14px] before:mr-2.5 before:text-accent before:content-['+']">
              {item}
            </li>
          ))}
        </ul>
        {ask && (
          <LogoButton href="/contact" variant="primary">
            Ask about this
          </LogoButton>
        )}
      </div>
      <ViewFrame className="h-[420px] max-[860px]:order-first max-[860px]:h-[240px]">
        {image && <RemoteImage src={image} alt="" className="absolute inset-0 size-full object-cover" />}
        <span className="tag tag-square absolute left-[34px] top-8 z-[2]">{title}</span>
        <span aria-hidden="true" className="absolute inset-0 z-[2] grid place-items-center">
          <LogoMark className="w-[72px]" sizes="72px" />
        </span>
        {related && (
          <p className="absolute inset-x-[34px] bottom-[30px] z-[3] text-center text-[13px]">
            <Link href={related.href} className="text-accent hover:underline">
              See related project: {related.title} →
            </Link>
          </p>
        )}
      </ViewFrame>
    </article>
  );
}
