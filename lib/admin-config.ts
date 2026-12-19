import { categories } from "@/lib/types";
import type { Brand, Feedback, Project, Service } from "@/lib/types";

/** What the dashboard shows and edits for each kind of item. Labels follow the dashboard design. */
export type CollectionKey = "projects" | "services" | "brands" | "feedback";
export type AnyItem = (Project | Service | Brand | Feedback) & Record<string, unknown>;

export type FieldDef = {
  name: string;
  label: string;
  kind: "text" | "area" | "select" | "link";
  options?: readonly string[];
  required?: boolean;
  hint?: string;
  /** In a two-column form: take the whole row. Text areas always do. */
  full?: boolean;
};

export type CollectionDef = {
  label: string;
  one: string;
  fields: FieldDef[];
  /** Lay the fields out in two columns (a field with `full` still takes the whole row). Default: one column. */
  twoColumns?: boolean;
  /** One list row: title, second line and picture. */
  row: (item: AnyItem) => { title: string; sub: string; image: string };
  /** What the editor shows for an existing item's current value. */
  initial?: (item: AnyItem, field: FieldDef) => string;
};

const s = (v: unknown) => (typeof v === "string" ? v : "");

export const collections: Record<CollectionKey, CollectionDef> = {
  projects: {
    label: "Projects",
    one: "project",
    twoColumns: true,
    fields: [
      { name: "category", label: "Category", kind: "select", options: categories, full: true },
      { name: "title", label: "Title", kind: "text", required: true },
      { name: "client", label: "Client", kind: "text" },
      { name: "delivered", label: "Delivered", kind: "text", full: true },
      { name: "year", label: "Year", kind: "text", hint: "Four digits, e.g. 2026" },
      { name: "video", label: "Video link", kind: "link", hint: "A YouTube or Vimeo link, or a direct .mp4 / .webm link." },
      { name: "summary", label: "Summary", kind: "area", hint: "One or two sentences shown under the title." },
      { name: "image", label: "Cover image (link)", kind: "link", hint: "A full https:// link to the picture.", full: true },
    ],
    row: (x) => ({ title: s(x.title), sub: `${s(x.category)} · ${s(x.client)}`, image: s(x.image) }),
  },
  services: {
    label: "Services",
    one: "service",
    fields: [
      { name: "title", label: "Name", kind: "text", required: true },
      { name: "text", label: "Description", kind: "area" },
      { name: "items", label: "Included (one per line)", kind: "area" },
      { name: "image", label: "Image (link)", kind: "link", hint: "A full https:// link to the picture." },
    ],
    row: (x) => ({ title: s(x.title), sub: s(x.text), image: s(x.image) }),
    initial: (x, f) => (f.name === "items" && Array.isArray(x.items) ? (x.items as string[]).join("\n") : s(x[f.name])),
  },
  brands: {
    label: "Brands",
    one: "brand",
    fields: [
      { name: "title", label: "Brand name", kind: "text", required: true },
      { name: "image", label: "Logo (link)", kind: "link", hint: "A full https:// link to the logo (a light logo on a transparent background works best)." },
    ],
    row: (x) => ({ title: s(x.title), sub: "Logo slider", image: s(x.image) }),
  },
  feedback: {
    label: "Feedback",
    one: "review",
    fields: [
      { name: "name", label: "Client name", kind: "text", required: true },
      { name: "role", label: "Role and company", kind: "text" },
      { name: "quote", label: "Quote", kind: "area", required: true },
      { name: "rating", label: "Rating", kind: "select", options: ["5", "4", "3", "2", "1"] },
      { name: "image", label: "Photo (link)", kind: "link", hint: "A full https:// link to the picture." },
    ],
    row: (x) => ({ title: s(x.name), sub: s(x.quote), image: s(x.image) }),
  },
};

export const isCollectionKey = (v: string): v is CollectionKey => v in collections;
