import { brandSeed } from "@/content/brands";
import { feedbackSeed } from "@/content/feedback";
import { cache } from "react";
import { contentDefaults, contentKeys, legacyKeys } from "@/content/page-content";
import { settingDefaults } from "@/content/pages";
import { projectSeed } from "@/content/projects";
import { serviceSeed } from "@/content/services";
import { firebaseReady, isSeeded, readConfig, readLive, type CollectionName, type ItemOf } from "@/lib/store";
import type { Brand, Feedback, PageContent, Project, Service, Settings } from "@/lib/types";

/*
 * Everything the website shows comes through here: Firestore when it is connected, otherwise the seed files.
 * Only Published items are returned. Sample projects ("Project title") show outside production only.
 */
// SHOW_SAMPLE_CONTENT=1 keeps the design samples visible in a production build (used to compare with the design).
const inProduction = process.env.NODE_ENV === "production" && process.env.SHOW_SAMPLE_CONTENT !== "1";
const byOrder = <T extends { order: number }>(a: T[]) => [...a].sort((x, y) => x.order - y.order);
const visible = <T extends { live: boolean }>(a: T[]) => a.filter((x) => x.live);

/** Starter content stands in until the database has been seeded. */
async function load<K extends CollectionName>(name: K, seed: ItemOf[K][]): Promise<ItemOf[K][]> {
  if (!firebaseReady()) return seed;
  const items = await readLive(name);
  return items.length === 0 && !(await isSeeded()) ? seed : items;
}

export async function getProjects(): Promise<Project[]> {
  return byOrder(visible(await load("projects", projectSeed))).filter((p) => !(inProduction && p.placeholder));
}
export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug);
}
export async function getServices(): Promise<Service[]> {
  return byOrder(visible(await load("services", serviceSeed)));
}
export async function getBrands(): Promise<Brand[]> {
  return byOrder(visible(await load("brands", brandSeed)));
}
export async function getFeedback(): Promise<Feedback[]> {
  return byOrder(visible(await load("feedback", feedbackSeed)));
}
/** Every editable text: the dashboard's value when there is one, else the default. Cached for one request. */
export const getPageContent = cache(async (): Promise<PageContent> => {
  const stored = firebaseReady() ? ((await readConfig("pages")) as Record<string, unknown>) : {};
  const out: PageContent = { ...contentDefaults };
  const take = (key: string, value: unknown) => {
    if (contentKeys.has(key) && typeof value === "string" && value.trim()) out[key] = value;
  };
  // Values saved before migration 004 keep working until it has run.
  for (const [old, targets] of Object.entries(legacyKeys)) {
    const value = stored[old];
    if (typeof value !== "string") continue;
    const parts = targets.length > 1 ? value.split(/\r?\n/) : [value];
    targets.forEach((key, i) => take(key, i === targets.length - 1 ? parts.slice(i).join(" ") : parts[i]));
  }
  for (const [key, value] of Object.entries(stored)) take(key, value);
  return out;
});
export async function getSettings(): Promise<Settings> {
  return firebaseReady() ? { ...settingDefaults, ...(await readConfig<Settings>("settings")) } : { ...settingDefaults };
}
