import { brandSeed } from "@/content/brands";
import { feedbackSeed } from "@/content/feedback";
import { pageDefaults, settingDefaults } from "@/content/pages";
import { projectSeed } from "@/content/projects";
import { serviceSeed } from "@/content/services";
import type { Brand, Feedback, PageContent, Project, Service, Settings } from "@/lib/types";

/*
 * Everything the website shows comes through here. Step by step: today the seed files, later Firestore
 * (see lib/store). Only Published items are returned; sample projects only outside production.
 */
// SHOW_SAMPLE_CONTENT=1 keeps the design samples visible in a production build (used to compare with the design).
const inProduction = process.env.NODE_ENV === "production" && process.env.SHOW_SAMPLE_CONTENT !== "1";
const byOrder = <T extends { order: number }>(a: T[]) => [...a].sort((x, y) => x.order - y.order);
const visible = <T extends { live: boolean }>(a: T[]) => a.filter((x) => x.live);

export async function getProjects(): Promise<Project[]> {
  return byOrder(visible(projectSeed)).filter((p) => !(inProduction && p.placeholder));
}
export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug);
}
export async function getServices(): Promise<Service[]> {
  return byOrder(visible(serviceSeed));
}
export async function getBrands(): Promise<Brand[]> {
  return byOrder(visible(brandSeed));
}
export async function getFeedback(): Promise<Feedback[]> {
  return byOrder(visible(feedbackSeed));
}
export async function getPageContent(): Promise<PageContent> {
  return { ...pageDefaults };
}
export async function getSettings(): Promise<Settings> {
  return { ...settingDefaults };
}
