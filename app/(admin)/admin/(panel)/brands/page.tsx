import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { ItemManager } from "@/components/admin/ItemManager";
import { collections, type AnyItem } from "@/lib/admin-config";
import { readAll } from "@/lib/store";

export const metadata: Metadata = { title: collections.brands.label };

export default async function Page({ searchParams }: { searchParams: Promise<{ new?: string }> }) {
  await requireAdmin(); // layouts are skipped on client navigations, so every page checks for itself
  const items = (await readAll("brands")) as unknown as AnyItem[];
  return <ItemManager collection="brands" items={items} openNew={(await searchParams).new === "1"} />;
}
