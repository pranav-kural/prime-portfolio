import type { Metadata } from 'next';
import { highlightedProjects, pastProjects } from '@/content/projects';
import { ossContributions } from '@/content/oss';
import { ProjectCard } from '@/components/ProjectCard';
import { RailLayout } from '@/components/RailLayout';
import { TagPill } from '@/components/TagPill';
import { tagSlug } from '@/lib/tags';
import { ogImageUrl } from '@/lib/og';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Highlighted, past, and open-source projects by Pranav Kural.',
  openGraph: {
    title: 'Projects',
    description: 'Highlighted, past, and open-source projects.',
    images: [ogImageUrl('Projects', 'PRANAV KURAL')],
  },
};

type Search = { tag?: string };

function matchesTag(tags: string[], slug: string): boolean {
  return tags.some((t) => tagSlug(t) === slug);
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const { tag } = await searchParams;
  const filter = tag?.toLowerCase();

  const highlighted = filter
    ? highlightedProjects().filter((p) => matchesTag(p.tags, filter))
    : highlightedProjects();
  const past = filter
    ? pastProjects().filter((p) => matchesTag(p.tags, filter))
    : pastProjects();

  // For the filter strip: union of all distinct tags across projects
  const allTags = Array.from(
    new Set([...highlightedProjects(), ...pastProjects()].flatMap((p) => p.tags)),
  ).sort();

  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <h1 className="h-display">Projects</h1>
        <div className="flex flex-wrap items-center gap-2">
          <span className="label-mono mr-2">Filter</span>
          {filter ? (
            <Link
              href="/projects"
              className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 border border-[var(--fg)] rounded text-[var(--fg)]"
            >
              clear ✕
            </Link>
          ) : null}
          {allTags.map((t) => (
            <TagPill key={t} tag={t} variant="project" />
          ))}
        </div>
      </header>

      <RailLayout
        sections={[
          {
            id: 'highlighted',
            label: 'Highlighted',
            children:
              highlighted.length > 0 ? (
                <div className="space-y-6">
                  {highlighted.map((p, i) => (
                    <ProjectCard key={p.slug} project={p} index={i} />
                  ))}
                </div>
              ) : (
                <p className="text-[var(--fg-muted)]">No matching projects.</p>
              ),
          },
          {
            id: 'past',
            label: 'Past',
            children:
              past.length > 0 ? (
                <div className="space-y-6">
                  {past.map((p, i) => (
                    <ProjectCard key={p.slug} project={p} index={i} />
                  ))}
                </div>
              ) : (
                <p className="text-[var(--fg-muted)]">No matching projects.</p>
              ),
          },
          {
            id: 'open-source',
            label: 'Open source',
            children: (
              <ul className="space-y-4">
                {ossContributions.map((c) => (
                  <li key={c.name} className="border-t border-[var(--border)] pt-4">
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium hover:underline"
                    >
                      {c.name} ↗
                    </a>
                    <p className="mt-1 text-sm text-[var(--fg-muted)]">{c.description}</p>
                  </li>
                ))}
              </ul>
            ),
          },
        ]}
      />
    </div>
  );
}
