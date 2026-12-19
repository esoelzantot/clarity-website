import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { ContentForm } from "@/components/admin/ContentForm";
import { settingFields } from "@/content/pages";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  await requireAdmin(); // layouts are skipped on client navigations, so every page checks for itself
  return <ContentForm kind="settings" title="Settings" fields={settingFields} values={{ ...(await getSettings()) }} />;
}
