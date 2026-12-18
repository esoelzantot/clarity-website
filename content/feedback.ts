import type { Feedback } from "@/lib/types";

/*
 * TODO: REPLACE — SAMPLE reviews from the design: invented names, quotes and ratings.
 * They are Published on purpose for now (also in production), under a "sample reviews" note.
 * Replace them in the dashboard (Feedback) with real ones, then drop the note below.
 */
export const feedbackNote = "Sample reviews, to be replaced with real client feedback before launch.";

const f = (n: number, role: string, quote: string): Feedback => ({ id: `sample-${n + 1}`, name: "Client name", role, quote, rating: 5, image: "", live: true, order: n });

export const feedbackSeed: Feedback[] = [
  f(0, "Marketing lead, Brand", "They planned the shoot so well that the day itself felt easy. The film looks exactly like the brief."),
  f(1, "Founder, Brand", "Clear direction, a calm crew, and a final design we did not need to touch."),
  f(2, "Brand manager, Company", "One team from concept to delivery, and every platform cut arrived on time."),
];
