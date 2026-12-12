/** Home page copy, taken from clarity-design/design.html. TODO: REPLACE the stats with real figures. */

export const hero = {
  tag: "Photography & video production",
  lines: ["Films and photos", "that make your brand clear."],
  sub: "A production studio built on clarity: images and films made with intention, craft and a cinematic eye.",
  /** Showreel sources. Set `video` (e.g. "/media/reel.mp4") to replace the cover and the "coming soon" note. */
  reel: {
    video: undefined as string | undefined,
    poster: "/brand/cover.webp",
    alt: "Clarity Media Production showreel cover",
    note: "Showreel coming soon",
  },
};

export const clients = [
  { name: "Oriflame", logo: "/brand/clients/oriflame.png", width: 216, height: 44 },
  { name: "Mamiba", logo: "/brand/clients/mamiba.png", width: 141, height: 36 },
  { name: "My Way", logo: "/brand/clients/my-way.png", width: 144, height: 48 },
  { name: "Farida Osman", logo: "/brand/clients/farida-osman.png", width: 81, height: 54 },
  { name: "CIPE", logo: "/brand/clients/cipe.png", width: 261, height: 32, alt: "CIPE, Center for International Private Enterprise" },
  { name: "Essence Naturals", logo: "/brand/clients/essence-naturals.png", width: 162, height: 64 },
  { name: "BYD", logo: "/brand/clients/byd.png", width: 78, height: 19 },
  { name: "ANA", logo: "/brand/clients/ana.png", width: 156, height: 56, alt: "ANA, Alexandria National Automotive" },
  { name: "Kia", logo: "/brand/clients/kia.png", width: 69, height: 18 },
  { name: "LA7", logo: "/brand/clients/la7.png", width: 100, height: 46 },
] as const;

export type Client = (typeof clients)[number];

export const services = {
  sub: "From the first idea to the final delivery, planned, shot and finished under one roof.",
  items: [
    { title: "Photography", icon: "camera", text: "Stills for brands, products, spaces and events, shot and retouched with one consistent visual language." },
    { title: "Videography", icon: "video", text: "Cinematic capture from concept and direction through the shoot day, with a crew scaled to the project." },
    { title: "Editing & post", icon: "sliders", text: "Edit, colour, sound and delivery, including every platform version, until each frame answers the brief." },
  ],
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

export const stats = [
  { value: "120", label: "Projects delivered" },
  { value: "10", label: "Brands we’ve worked with" },
  { value: "5", label: "Years behind the camera" },
  { value: "40", label: "Campaigns finished" },
] as const;
