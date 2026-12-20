import type { Metadata } from "next";
import { PageContentManager } from "@/components/admin/PageContentManager";
import { requireAdmin } from "@/lib/auth";
import { getPageContent } from "@/lib/data";

export const metadata: Metadata = { title: "Page content" };

export default async function PagesPage() {
  await requireAdmin(); // layouts are skipped on client navigations, so every page checks for itself
  return <PageContentManager values={await getPageContent()} />;
}
