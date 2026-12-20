import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Contact } from "@/components/sections/Contact";
import { getPageContent, getSettings } from "@/lib/data";
import { heroFor } from "@/lib/page-text";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Tell us about your project and Clarity Media Production will tell you how they would shoot it.",
  path: "/contact",
});

export default async function ContactPage() {
  const [settings, content] = await Promise.all([getSettings(), getPageContent()]);
  const hero = heroFor(content, "contact", `mailto:${settings.contactEmail}`);
  return (
    <>
      <Container>
        <PageHero content={hero} />
      </Container>
      <Contact email={settings.contactEmail} content={content} />
    </>
  );
}
