/*
 * TODO: REPLACE — SAMPLE reviews. The quotes, names, roles and ratings are dummy data from the design.
 * They are visible on the site (including production) by request, under the "Sample reviews" note.
 * Before launch: put real feedback here and remove the note, or set `showFeedback` to false.
 */
export const showFeedback = true;

export const feedbackNote = "Sample reviews, to be replaced with real client feedback before launch.";

export type Feedback = { quote: string; name: string; role: string; rating: number };

export const feedback: readonly Feedback[] = [
  { quote: "They planned the shoot so well that the day itself felt easy. The film looks exactly like the brief.", name: "Client name", role: "Marketing lead, Brand", rating: 5 },
  { quote: "Clear direction, a calm crew, and a final design we did not need to touch.", name: "Client name", role: "Founder, Brand", rating: 5 },
  { quote: "One team from concept to delivery, and every platform cut arrived on time.", name: "Client name", role: "Brand manager, Company", rating: 5 },
];
