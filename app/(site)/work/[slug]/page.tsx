import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/sections/CtaSection";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectMedia } from "@/components/work/ProjectMedia";
import { StoryCards } from "@/components/work/StoryCards";
import type { PageHeroContent } from "@/content/page-heroes";
import { projectStory } from "@/content/stories";
import { getPageContent, getProject, getProjects } from "@/lib/data";
import { titleLines } from "@/lib/page-text";
import { pageMetadata } from "@/lib/seo";

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const project = await getProject((await params).slug);
  if (!project) return {};
  const meta = pageMetadata({ title: project.title, description: project.summary || `${project.title} for ${project.client}.`, path: `/work/${project.slug}` });
  return project.image ? { ...meta, openGraph: { ...meta.openGraph, images: [project.image] }, twitter: { ...meta.twitter, images: [project.image] } } : meta;
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const [project, all, content] = await Promise.all([getProject(slug), getProjects(), getPageContent()]);
  if (!project) notFound();

  const at = all.findIndex((p) => p.id === project.id);
  const previous = all[(at - 1 + all.length) % all.length];
  const next = all[(at + 1) % all.length];
  const facts = [
    ["Client", project.client],
    ["Year", project.year],
    ["Category", project.category],
    ["Delivered", project.delivered],
  ];

  const words = project.title.split(" ");
  const hero: PageHeroContent = {
    name: project.title,
    icon: "play",
    lines: words.length > 1 ? [words.slice(0, -1).join(" "), words[words.length - 1]] : [project.title, ""],
    sub: project.summary || content["project.hero.fallbackSubtitle"],
    tags: [],
  };

  return (
    <>
      <Container className="relative">
        <PageHero content={hero} trail={[{ label: "Home", href: "/" }, { label: "Work", href: "/work" }]} />

        <ProjectMedia project={project} />

        <dl className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] border-y border-line">
          {facts.map(([term, value]) => (
            <div key={term} className="py-[22px]">
              <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">{term}</dt>
              <dd className="mt-2">{value}</dd>
            </div>
          ))}
        </dl>

        <SectionTitle className="mt-[100px]" index="01" label={content["project.storySection.eyebrow"]} lines={titleLines(content, "project.storySection.titleLine1", "project.storySection.titleLine2")} />
        <StoryCards items={projectStory.map((s, i) => ({ ...s, title: content[`project.storySection.card${i + 1}Title`], text: content[`project.storySection.card${i + 1}Text`] }))} />

        <nav aria-label="More projects" className="mt-20 grid grid-cols-2 gap-5 max-md:grid-cols-1">
          {[
            { p: previous, label: `← ${content["project.navigation.previousLabel"]}`, align: "" },
            { p: next, label: `${content["project.navigation.nextLabel"]} →`, align: "text-right" },
          ].map(({ p, label, align }) => (
            <Link key={label} href={`/work/${p.slug}`} className={`block rounded-[24px] border border-line-frame p-6 font-display text-[20px] font-bold transition-colors duration-(--dur-fast) hover:border-accent ${align}`}>
              <small className="mb-2 block font-body text-[12px] font-medium text-accent">{label}</small>
              {p.title}
            </Link>
          ))}
        </nav>
      </Container>
      <CtaSection />
    </>
  );
}
