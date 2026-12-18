import { Container } from "@/components/ui/Container";
import { statCaptions } from "@/content/pages";
import type { PageContent } from "@/lib/types";
import { cn } from "@/lib/cn";

const plus = "absolute -left-1.5 text-[20px] font-light leading-none text-accent";
const keys = ["statProjects", "statBrands", "statYears", "statCampaigns"] as const;

/** Four figures in a ruled strip with "+" marks on the joints: 2×2 below 960px, one row above. */
export function Stats({ content, bare }: { content: PageContent; /** Inside a page that already has its own gutters. */ bare?: boolean }) {
  const Wrap = bare ? "div" : Container;
  return (
    <section aria-label="Studio in numbers" className="pt-[100px] max-md:pt-20">
      <Wrap>
        <dl className="grid grid-cols-2 border-y border-line bg-[radial-gradient(rgb(127_232_200/0.11)_1px,transparent_1.3px)] bg-[length:16px_16px] lg:grid-cols-4">
          {keys.map((key, i) => {
            const value = content[key] ?? "";
            const plusSign = value.endsWith("+");
            return (
              <div key={key} className="relative flex flex-col border-line px-7 py-11 max-lg:even:border-l max-lg:[&:nth-child(n+3)]:border-t max-md:px-4 max-md:py-7 lg:[&+&]:border-l">
                <span aria-hidden="true" className={`${plus} -top-[11px]`}>+</span>
                {/* In the 2×2 layout the first row's lower mark is the second row's upper one. */}
                <span aria-hidden="true" className={cn(plus, "-bottom-[11px]", i < 2 && "max-lg:hidden")}>+</span>
                <span aria-hidden="true" className="mb-7 text-[11px] font-medium tracking-[0.2em] text-field-label max-md:mb-4">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <dt className="order-last mt-3.5 text-body max-md:text-small max-md:leading-snug">{statCaptions[key]}</dt>
                <dd className="font-display text-[clamp(56px,7vw,96px)] font-bold leading-none tracking-[-0.04em] max-md:text-[46px]">
                  {plusSign ? value.slice(0, -1) : value}
                  {plusSign && <span className="text-accent">+</span>}
                </dd>
              </div>
            );
          })}
        </dl>
      </Wrap>
    </section>
  );
}
