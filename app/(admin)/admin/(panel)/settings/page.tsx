import type { Metadata } from "next";
import { ContentForm } from "@/components/admin/ContentForm";
import { settingFields } from "@/content/pages";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  return <ContentForm kind="settings" title="Settings" fields={settingFields} values={{ ...(await getSettings()) }} />;
}
