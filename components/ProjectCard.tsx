import Link from 'next/link';
import type { Project } from '@/lib/types';
import { MetaRow } from './MetaRow';
import { TagPill } from './TagPill';

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-mono text-xs text-[var(--fg-subtle)] hover:text-[var(--fg)]"
    >
      {children}
    </a>
  );
}

const INDEX_COLORS = [
  'text-[var(--emerald)]',
  'text-[var(--cyan)]',
  'text-[var(--purple)]',
] as const;

export function ProjectCard({ project, index }: { project: Project; index?: number }) {
  const title = project.caseStudy ? (
    <Link href={`/projects/${project.slug}`}>{project.name}</Link>
  ) : project.href ? (
    <a href={project.href} target="_blank" rel="noopener noreferrer">
      {project.name} ↗
    </a>
  ) : (
    project.name
  );

  const indexColor =
    typeof index === 'number' ? INDEX_COLORS[index % INDEX_COLORS.length] : undefined;

  return (
    <article className="border-t border-[var(--border)] pt-6">
      <MetaRow
        primary={
          <h3 className="text-lg">
            {typeof index === 'number' ? (
              <span className={`font-mono text-sm mr-2 ${indexColor ?? ''}`}>
                {String(index + 1).padStart(2, '0')}.
              </span>
            ) : null}
            {title}
          </h3>
        }
        meta={project.period}
      >
        <p>{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <TagPill key={tag} tag={tag} variant="project" />
          ))}
        </div>
        {(project.href || project.repo || project.npm || project.links) ? (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {project.href && !project.caseStudy ? (
              <ExternalLink href={project.href}>Site ↗</ExternalLink>
            ) : null}
            {project.repo ? (
              <ExternalLink href={`https://github.com/${project.repo}`}>Repo ↗</ExternalLink>
            ) : null}
            {project.npm ? (
              <ExternalLink href={`https://www.npmjs.com/package/${project.npm}`}>
                NPM ↗
              </ExternalLink>
            ) : null}
            {project.links?.map((l) => (
              <ExternalLink key={l.href} href={l.href}>
                {l.label} ↗
              </ExternalLink>
            ))}
          </div>
        ) : null}
      </MetaRow>
    </article>
  );
}
