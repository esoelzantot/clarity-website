import type { Metadata } from "next";
import { ItemManager } from "@/components/admin/ItemManager";
import { collections, type AnyItem } from "@/lib/admin-config";
import { readAll } from "@/lib/store";

export const metadata: Metadata = { title: collections.projects.label };

export default async function Page({ searchParams }: { searchParams: Promise<{ new?: string }> }) {
  const items = (await readAll("projects")) as unknown as AnyItem[];
  return <ItemManager collection="projects" items={items} openNew={(await searchParams).new === "1"} />;
}
