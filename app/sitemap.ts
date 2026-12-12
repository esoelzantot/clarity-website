import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// Only routes that exist. Add /work, /services, /about, /contact and each project as they are built.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: base, changeFrequency: "monthly", priority: 1 }];
}
