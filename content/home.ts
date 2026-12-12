import type { IconName } from "@/components/ui/Icon";

// TODO: REPLACE — every placeholder below. Copy comes from the design brief; nothing here is invented client data.

export const hero = {
  tag: "Photography & video production",
  lines: ["We create", "visual stories."],
  sub: "A production studio built on clarity: images and films made with intention, craft and a cinematic eye.",
  /** TODO: REPLACE — path to the showreel file in /public, e.g. "/media/reel.mp4". */
  reel: undefined as string | undefined,
} as const;

/** Brand wordmarks, grouped into the three slides of the slider. TODO: REPLACE with real logo files. */
export const brandSlides = [
  ["Oriflame", "MAMIBA", "My Way", "Farida Osman"],
  ["CIPE", "Essence Naturals", "BYD"],
  ["ANA", "Kia", "LA7"],
] as const;

export const work = {
  title: ["A showcase of", "our recent work."],
} as const;

type Service = { title: string; text: string; icon: IconName };

export const services = {
  title: ["Everything you need", "to tell the story."],
  sub: "From the first idea to the final delivery, planned, shot and finished under one roof.",
  items: [
    { title: "Photography", text: "Brand, product and portrait stills, lit and finished with a consistent eye.", icon: "camera" },
    { title: "Videography", text: "Films from brief to delivery: concept, shoot and cut for every screen.", icon: "video" },
    { title: "Editing & post", text: "Edit, colour and sound, finished so the story reads clearly.", icon: "sliders" },
  ] satisfies Service[],
  all: { title: "See all services", text: "Explore our full catalog" },
} as const;

export const process = {
  title: ["Plan it. Shoot it.", "Finish it."],
  sub: "Three stages, one team, and the same people from the first call to the final delivery.",
  steps: [
    { title: "Plan", text: "We agree the story, the look and the schedule before a camera comes out." },
    { title: "Shoot", text: "A small, focused crew captures it on location or in studio." },
    { title: "Finish", text: "Edit, grade and deliver in every format you need." },
  ],
} as const;

export const stats = [
  { value: 120, suffix: "+", label: "Projects delivered" },
  { value: 10, suffix: "+", label: "Brands we've worked with" },
  { value: 5, suffix: "+", label: "Years behind the camera" },
  { value: 40, suffix: "+", label: "Campaigns finished" },
] as const;

export const testimonials = {
  title: ["What our clients", "say about us."],
  /** TODO: REPLACE — placeholder quotes and attributions. Do not publish. */
  items: [
    { quote: "[Client quote about the planning and the first call.]", name: "[CLIENT NAME]", role: "[Role, company]" },
    { quote: "[Client quote about the shoot day and the crew.]", name: "[CLIENT NAME]", role: "[Role, company]" },
    { quote: "[Client quote about the final delivery.]", name: "[CLIENT NAME]", role: "[Role, company]" },
  ],
} as const;

export const contact = {
  title: ["Have a story", "to tell?"],
  sub: "Tell us what you're making and we'll tell you how we'd shoot it.",
} as const;
