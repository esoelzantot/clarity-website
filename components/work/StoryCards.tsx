import { cn } from "@/lib/cn";

/** Three short cards under a section title. */
export function StoryCards({ items }: { items: readonly { tag: string; title: string; text: string }[] }) {
  return (
    <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
      {items.map((item) => (
        <article key={item.title} className={cn("leaf px-7 py-8")}>
          <b className="text-[13px] font-semibold text-accent">{item.tag}</b>
          <h3 className="my-2.5 font-display text-[24px] font-bold">{item.title}</h3>
          <p className="leading-[1.7] text-body">{item.text}</p>
        </article>
      ))}
    </div>
  );
}
