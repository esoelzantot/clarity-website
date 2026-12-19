import { brandSeed } from "@/content/brands";
import { feedbackSeed } from "@/content/feedback";
import { pageDefaults, settingDefaults } from "@/content/pages";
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
export async function getPageContent(): Promise<PageContent> {
  return firebaseReady() ? ({ ...pageDefaults, ...(await readConfig("pages")) } as PageContent) : { ...pageDefaults };
}
export async function getSettings(): Promise<Settings> {
  return firebaseReady() ? { ...settingDefaults, ...(await readConfig<Settings>("settings")) } : { ...settingDefaults };
}
