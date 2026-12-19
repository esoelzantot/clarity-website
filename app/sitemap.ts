import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/data";
import { siteUrl } from "@/lib/site-url";

const base = siteUrl;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/work", "/services", "/about", "/contact"].map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 }));
  const projects = (await getProjects()).map((p) => ({ url: `${base}/work/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.6 }));
  return [...pages, ...projects];
}
