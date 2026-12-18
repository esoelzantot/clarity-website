/** Home page copy, taken from clarity-design/design.html. TODO: REPLACE the stats with real figures. */

export const hero = {
  tag: "Photography & video production",
  /** Showreel sources. Set `video` (e.g. "/media/reel.mp4") to replace the cover and the "coming soon" note. */
  reel: {
    video: undefined as string | undefined,
    poster: "/brand/cover.webp",
    alt: "Clarity Media Production showreel cover",
    note: "Showreel coming soon",
  },
};

export const services = {
  sub: "From the first idea to the final delivery, planned, shot and finished under one roof.",
  cta: { title: "Not sure what you need?", text: "Tell us the goal and we’ll suggest the format", button: "Talk to us" },
} as const;

export const process = {
  sub: "Three stages, one team, and the same people from the first call to the final delivery.",
  steps: [
    { title: "Plan", text: "We start with your brief and one question: what should the viewer feel? Shots, crew and schedule follow." },
    { title: "Shoot", text: "Calm sets and clear direction. Light, composition and movement are decided before the day starts." },
    { title: "Finish", text: "Edit, colour, sound and delivery, with every platform version ready when the brief says." },
  ],
} as const;
