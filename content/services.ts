import type { Service } from "@/lib/types";

const s = (n: number, title: string, text: string, items: string[]): Service => ({ id: title.toLowerCase().replace(/[^a-z]+/g, "-"), title, text, items, image: "", live: true, order: n });

export const serviceSeed: Service[] = [
  s(0, "Photography", "Stills for brands, products, spaces and events, shot and retouched with one consistent visual language.", ["Brand and product stills", "Spaces and interiors", "Event coverage", "Retouching"]),
  s(1, "Videography", "Cinematic capture from concept and direction through the shoot day, with a crew scaled to the project.", ["Concept and direction", "Launch and brand films", "On-location shooting", "Crew scaled to the project"]),
  s(2, "Editing & post", "Edit, colour, sound and delivery, including every platform version, until each frame answers the brief.", ["Editing", "Colour grade", "Sound", "Platform versions"]),
  s(3, "Commercial content", "Stills and film made to present a product and work across the platforms you publish on.", ["Product campaigns", "Vertical film", "Social cuts", "Campaign stills"]),
];

/** Which kind of project is "related" to which service. */
export const serviceCategory: Record<string, string> = { Photography: "Photography", Videography: "Videography", "Commercial content": "Commercial" };
