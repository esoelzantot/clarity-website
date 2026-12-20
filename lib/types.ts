export const categories = ["Videography", "Photography", "Commercial", "Events"] as const;
export type Category = (typeof categories)[number];

type Managed = {
  id: string;
  /** Published items show on the website; hidden ones only in the dashboard. */
  live: boolean;
  order: number;
  createdAt?: string;
  updatedAt?: string;
};

export type Project = Managed & {
  slug: string;
  title: string;
  category: Category;
  client: string;
  delivered: string;
  year: string;
  summary: string;
  /** Link to a YouTube / Vimeo page or a direct video file. */
  video: string;
  /** Link to the cover image. */
  image: string;
  /** Sample entry from the design. Shown in development only. */
  placeholder?: boolean;
};

export type Service = Managed & { title: string; text: string; items: string[]; image: string };
export type Brand = Managed & { title: string; image: string };
export type Feedback = Managed & { name: string; role: string; quote: string; rating: number; image: string };

export const statuses = [
  { id: "new", label: "New" },
  { id: "progress", label: "In progress" },
  { id: "quoted", label: "Quote sent" },
  { id: "won", label: "Won" },
  { id: "closed", label: "Closed" },
] as const;
export type MessageStatus = (typeof statuses)[number]["id"];

export type Message = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  services: string[];
  budget: string;
  message: string;
  createdAt: string; // ISO
  status: MessageStatus;
  read: boolean;
  notes: string;
  /** Sample entry for the dashboard design. Never created in production. */
  sample?: boolean;
};

export type Settings = {
  contactEmail: string;
  phone: string;
  instagram: string;
  siteTitle: string;
  metaDescription: string;
  /** Country code (digits) added to local phone numbers for WhatsApp, e.g. "20" for Egypt. */
  defaultCountryCode: string;
};

/** Editable texts. Keys are stable ids; labels are what the dashboard shows. */
export type PageContent = Record<string, string>;
