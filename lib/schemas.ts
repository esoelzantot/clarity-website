import { z } from "zod";
import { contentPages, type ContentPageId } from "@/content/page-content";
import { categories } from "@/lib/types";
import { parseVideo } from "@/lib/video";

/** Server-side validation for everything the dashboard writes. */
const text = (max: number, label = "This field") => z.string().trim().max(max, `${label} must be under ${max} characters.`);
const required = (max: number, label: string) => text(max, label).min(1, `${label} is required.`);

const link = (label: string) =>
  z.string().trim().max(2000, `${label} is too long.`).refine((v) => v === "" || /^https:\/\/[^\s]+$/.test(v), `${label} must be a full https:// link.`);
const videoLink = link("Video link").refine((v) => v === "" || parseVideo(v) !== null, "Use a YouTube or Vimeo link, or a direct .mp4 / .webm link.");
const live = z.preprocess((v) => v === "1" || v === "on" || v === true, z.boolean());

export const projectSchema = z.object({
  title: required(120, "Title"),
  category: z.enum(categories, "Choose a category."),
  client: text(120, "Client"),
  delivered: text(200, "Delivered"),
  year: z.string().trim().regex(/^(\d{4}|TBC|)$/, "Use a four-digit year."),
  summary: text(300, "Summary"),
  video: videoLink,
  image: link("Cover image"),
  live,
});

export const serviceSchema = z.object({
  title: required(80, "Name"),
  text: text(400, "Description"),
  items: z
    .string()
    .transform((v) => v.split(/\r?\n/).map((l) => l.trim()).filter(Boolean))
    .pipe(z.array(z.string().max(80, "Each line must be under 80 characters.")).max(12, "Add at most 12 lines.")),
  image: link("Image"),
  live,
});

export const brandSchema = z.object({ title: required(80, "Brand name"), image: link("Logo"), live });

export const feedbackSchema = z.object({
  name: required(80, "Client name"),
  role: text(120, "Role"),
  quote: required(400, "Quote"),
  rating: z.coerce.number().int().min(1).max(5),
  image: link("Photo"),
  live,
});

export const messagePatchSchema = z.object({
  status: z.enum(["new", "progress", "quoted", "won", "closed"]).optional(),
  read: z.boolean().optional(),
  notes: text(4000, "Notes").optional(),
});

export const loginSchema = z.object({
  email: z.email("Enter a valid email address.").max(254),
  password: z.string().min(1, "Enter your password.").max(200),
  remember: live,
});

export const collectionSchemas = { projects: projectSchema, services: serviceSchema, brands: brandSchema, feedback: feedbackSchema } as const;

export const settingsSchema = z.object({
  contactEmail: z.email("Enter a valid email address.").max(254),
  phone: text(40, "Phone"),
  instagram: link("Instagram").refine((v) => v === "" || /^https:\/\/(www\.)?instagram\.com\//.test(v), "Use an instagram.com link."),
  siteTitle: required(80, "Site title"),
  metaDescription: text(300, "Meta description"),
  defaultCountryCode: z.string().trim().regex(/^\d{1,3}$/, "Use 1 to 3 digits, e.g. 20."),
});

/** The texts of one page: every key must be one of its fields, within its length limit. */
export const pageContentSchema = (id: ContentPageId) => {
  const page = contentPages.find((p) => p.id === id);
  const fields = page ? page.sections.flatMap((s) => s.fields) : [];
  return z.object(Object.fromEntries(fields.map((f) => [f.key, text(f.max, f.label).optional().default("")])));
};
