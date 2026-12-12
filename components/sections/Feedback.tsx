import { FeedbackSlider } from "@/components/feedback/FeedbackSlider";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { feedback, feedbackNote } from "@/content/feedback";

export function Feedback({ index, total }: { index: number; total: number }) {
  return (
    <>
      <Container className="mt-[140px] px-8 md:px-8">
        <div aria-hidden="true" className="perf" />
      </Container>
      <section id="feedback" aria-labelledby="feedback-title" className="pt-(--section-y)">
        <Container>
          <SectionTitle
            id="feedback-title"
            index={index}
            total={total}
            label="Client feedback"
            lines={["What our clients", "say about us."]}
            aside={feedbackNote}
          />
          <FeedbackSlider items={feedback} />
        </Container>
      </section>
    </>
  );
}
