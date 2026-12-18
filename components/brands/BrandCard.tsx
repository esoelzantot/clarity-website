import { RemoteImage } from "@/components/ui/RemoteImage";
import type { Brand } from "@/lib/types";
import { cn } from "@/lib/cn";

/** Camera-and-crew glyph in the card's corner tab. */
function TabGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 fill-heading" aria-hidden="true">
      <circle cx="7" cy="6" r="3" />
      <circle cx="14" cy="5" r="4" />
      <rect x="3" y="10" width="13" height="10" rx="2" />
      <path d="M16 14l6-4v10l-6-4z" />
    </svg>
  );
}

type Props = { brand: Brand; hidden?: boolean; /** Grid tile (About page) instead of a slider card. */ compact?: boolean };

/** One client: asymmetric card with a gradient hairline, a corner tab and the logo. */
export function BrandCard({ brand, hidden, compact }: Props) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className={cn(
        "group leaf brand-card grid shrink-0 place-items-center",
        compact ? "h-[133px]" : "h-[153px] basis-[78%] sm:basis-[calc((100%-18px)/2)] lg:basis-[calc((100%-54px)/4)]",
      )}
    >
      <span aria-hidden="true" className="absolute right-0 top-0 grid h-10 w-11 place-items-center rounded-[0_4px_0_18px] bg-brand transition-colors duration-(--dur-fast) group-hover:bg-(--c-brand-hover)">
        <TabGlyph />
      </span>
      <RemoteImage
        src={brand.image}
        alt={brand.title}
        draggable={false}
        className="h-auto max-h-[90px] w-auto min-w-[45%] max-w-[68%] object-contain opacity-75 transition-opacity duration-(--dur-base) group-hover:opacity-100"
      />
    </li>
  );
}
