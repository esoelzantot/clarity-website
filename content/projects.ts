import { z } from "zod";

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  client: z.string().min(1),
  category: z.enum(["Videography", "Photography", "Commercial", "Events"]),
  year: z.string().regex(/^\d{4}$/),
  /** Shown bottom-left of the frame. */
  format: z.string().min(1),
  delivered: z.string().min(1),
  summary: z.string().optional(),
  /** /public path to a thumbnail. Missing = the empty frame with the logo mark. */
  image: z.string().optional(),
});

export type Project = z.infer<typeof projectSchema>;

// TODO: REPLACE — placeholder projects from the design; add `image` when thumbnails arrive.
export const projects: Project[] = z.array(projectSchema).parse([
  { slug: "launch-film", title: "Launch film", client: "Idris Car KSA", category: "Videography", year: "2026", format: "16:9 · 4K", delivered: "Film, colour grade, social cuts", summary: "A showroom reveal film shot on location and cut for cinema and social." },
  { slug: "product-campaign", title: "Product campaign", client: "Essence Naturals", category: "Commercial", year: "2026", format: "4:5", delivered: "Product stills, vertical film" },
  { slug: "anniversary-night", title: "Anniversary night", client: "Oriflame", category: "Events", year: "2026", format: "3:2", delivered: "Event film, photo set" },
]);
