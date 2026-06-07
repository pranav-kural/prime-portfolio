import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allProjects, projectBySlug } from '@/content/projects';
import { caseStudyExists } from '@/lib/case-studies';
import { ogImageUrl } from '@/lib/og';
import { TagPill } from '@/components/TagPill';
import { MdxBody } from '@/components/Mdx';

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return allProjects.filter((p) => p.caseStudy).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project || !project.caseStudy) return {};
  return {
    title: project.name,
    description: project.tagline,
    openGraph: {
      title: project.name,
      description: project.tagline,
      images: [ogImageUrl(project.name, 'CASE STUDY')],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project || !project.caseStudy || !caseStudyExists(slug)) {
    notFound();
  }
  const { default: CaseStudy } = await import(`@/content/case-studies/${slug}.mdx`);

  return (
    <article className="space-y-8">
      <header className="space-y-4">
        <p className="label-mono">
          <Link href="/projects" className="hover:text-[var(--sage-fg)]">← Projects</Link>
        </p>
        <h1 className="h-display">{project.name}</h1>
        <p className="text-lg leading-relaxed text-[var(--fg-muted)] max-w-prose">
          {project.tagline}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <TagPill key={t} tag={t} variant="project" />
          ))}
        </div>
      </header>
      <MdxBody>
        <CaseStudy />
      </MdxBody>
    </article>
  );
}
