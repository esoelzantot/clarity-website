import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/sections/CtaSection";
import { Container } from "@/components/ui/Container";
import { PageBackdrop } from "@/components/ui/PageBackdrop";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectMedia } from "@/components/work/ProjectMedia";
import { StoryCards } from "@/components/work/StoryCards";
import { projectStory } from "@/content/stories";
import { getProject, getProjects } from "@/lib/data";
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
  const [project, all] = await Promise.all([getProject(slug), getProjects()]);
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

  return (
    <>
      <Container className="relative pt-10 max-md:pt-20">
        <PageBackdrop className="-top-[260px]" />
        <Link href="/work" className="inline-block py-3 text-[14px] text-accent hover:underline">
          ← All projects
        </Link>
        <header className="pb-12 pt-8 text-center">
          <p className="mt-[22px] inline-block rounded-full border border-line-frame px-[18px] py-2 text-[18px] font-semibold uppercase leading-[1.7] tracking-[0.14em] text-body">{project.category}</p>
          <h1 className="font-display text-[clamp(40px,7vw,92px)] font-bold leading-[1.02]">{project.title}</h1>
          {project.summary && <p className="mx-auto mt-[22px] max-w-[560px] text-[18px] leading-[1.7] text-body">{project.summary}</p>}
        </header>

        <ProjectMedia project={project} />

        <dl className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] border-y border-line">
          {facts.map(([term, value]) => (
            <div key={term} className="py-[22px]">
              <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">{term}</dt>
              <dd className="mt-2">{value}</dd>
            </div>
          ))}
        </dl>

        <SectionTitle className="mt-[100px]" index="01" label="The story" lines={["Behind", "the project."]} />
        <StoryCards items={projectStory} />

        <nav aria-label="More projects" className="mt-20 grid grid-cols-2 gap-5 max-md:grid-cols-1">
          {[
            { p: previous, label: "← Previous project", align: "" },
            { p: next, label: "Next project →", align: "text-right" },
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
