import type { Metadata } from "next";
import { ContentForm } from "@/components/admin/ContentForm";
import { pageFields } from "@/content/pages";
import { getPageContent } from "@/lib/data";

export const metadata: Metadata = { title: "Page content" };

export default async function PagesPage() {
  return <ContentForm kind="pages" title="Page content" fields={pageFields} values={await getPageContent()} />;
}
