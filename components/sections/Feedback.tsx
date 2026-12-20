import { FeedbackSlider } from "@/components/feedback/FeedbackSlider";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { feedbackNote } from "@/content/feedback";
import type { Feedback as Review } from "@/lib/types";

export function Feedback({ index, total, items, eyebrow, lines }: { index: number; total: number; items: Review[]; eyebrow: string; lines: readonly [string, string] }) {
  // The "sample" note goes away by itself once every shown review is a real one.
  const sample = items.some((r) => r.id.startsWith("sample-"));
  return (
    <>
      <Container className="mt-[140px] px-8 md:px-8">
        <div aria-hidden="true" className="perf" />
      </Container>
      <section id="feedback" aria-labelledby="feedback-title" className="pt-(--section-y)">
        <Container>
          <SectionTitle id="feedback-title" index={index} total={total} label={eyebrow} lines={lines} aside={sample ? feedbackNote : undefined} />
          <FeedbackSlider items={items} />
        </Container>
      </section>
    </>
  );
}
