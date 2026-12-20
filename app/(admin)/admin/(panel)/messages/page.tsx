import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { MessagesManager } from "@/components/admin/MessagesManager";
import { getSettings } from "@/lib/data";
import { readMessages } from "@/lib/store";

export const metadata: Metadata = { title: "Messages" };

export default async function MessagesPage() {
  await requireAdmin(); // layouts are skipped on client navigations, so every page checks for itself
  const [messages, settings] = await Promise.all([readMessages(), getSettings()]);
  return <MessagesManager messages={messages} countryCode={settings.defaultCountryCode} />;
}
