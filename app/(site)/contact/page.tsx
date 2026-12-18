import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { getSettings } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Tell us about your project and Clarity Media Production will tell you how they would shoot it.",
  path: "/contact",
});

export default async function ContactPage() {
  const settings = await getSettings();
  return <Contact email={settings.contactEmail} />;
}
