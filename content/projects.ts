import { z } from "zod";

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  client: z.string().min(1),
  category: z.enum(["Videography", "Photography", "Commercial", "Events"]),
  year: z.string().regex(/^\d{4}$/),
  /** Shown bottom-left of the frame, e.g. "16:9 · 4K". */
  format: z.string().min(1),
  delivered: z.string().min(1),
  /** /public path to a still (AVIF/WebP). Missing = graded placeholder. */
  poster: z.string().optional(),
  /** /public path to a ≤3MB muted loop used for hover preview. */
  preview: z.string().optional(),
});

export type Project = z.infer<typeof projectSchema>;

// TODO: REPLACE — clients and deliverables follow the brief; titles, years and formats are placeholders.
export const projects: Project[] = z.array(projectSchema).parse([
  {
    slug: "launch-film",
    title: "Launch film",
    client: "Idris Car KSA",
    category: "Videography",
    year: "2026",
    format: "16:9 · 4K",
    delivered: "Film, colour grade, social cuts",
  },
  {
    slug: "product-campaign",
    title: "Product campaign",
    client: "Essence Naturals",
    category: "Commercial",
    year: "2026",
    format: "4:5",
    delivered: "Product stills, vertical film",
  },
  {
    slug: "anniversary-night",
    title: "Anniversary night",
    client: "Oriflame",
    category: "Events",
    year: "2026",
    format: "3:2",
    delivered: "Event film, photo set",
  },
]);
