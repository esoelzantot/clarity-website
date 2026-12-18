import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { pageHeroes } from "@/content/page-heroes";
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
  const hero = { ...pageHeroes.contact, primary: { ...pageHeroes.contact.primary, href: `mailto:${settings.contactEmail}` } };
  return (
    <>
      <Container>
        <PageHero content={hero} />
      </Container>
      <Contact email={settings.contactEmail} />
    </>
  );
}
