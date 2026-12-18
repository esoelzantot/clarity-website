import type { Category, Project } from "@/lib/types";

/** Frame caption on a project, by kind of work. */
export const formatFor = (c: Category): string => ({ Videography: "16:9 · 4K", Photography: "3:2", Commercial: "4:5", Events: "3:2" })[c];

const real = (n: number, p: Omit<Project, "id" | "live" | "order" | "year" | "video" | "image">): Project => ({
  id: p.slug, live: true, order: n, year: "2026", video: "", image: "", ...p,
});

// TODO: REPLACE — placeholder entries from the design ("Project title", year "TBC"). Development only.
const sample = (n: number, category: Category): Project => ({
  id: `project-${n}`, slug: `project-${n}`, title: "Project title", category, client: "Client name", delivered: "Deliverables",
  year: "TBC", summary: "A short summary of the project goes here.", video: "", image: "", live: true, order: n, placeholder: true,
});

/** Seed for a new database, and what the site shows while Firebase is not connected. */
export const projectSeed: Project[] = [
  real(0, { slug: "launch-film", title: "Launch film", category: "Videography", client: "Idris Car KSA", delivered: "Film, colour grade, social cuts", summary: "A showroom reveal film shot on location and cut for cinema and social." }),
  real(1, { slug: "product-campaign", title: "Product campaign", category: "Commercial", client: "Essence Naturals", delivered: "Product stills, vertical film", summary: "A short summary of the project goes here." }),
  real(2, { slug: "anniversary-night", title: "Anniversary night", category: "Events", client: "Oriflame", delivered: "Event film, photo set", summary: "A short summary of the project goes here." }),
  sample(3, "Photography"), sample(4, "Videography"), sample(5, "Commercial"),
  sample(6, "Photography"), sample(7, "Events"), sample(8, "Videography"),
];
