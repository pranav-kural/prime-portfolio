import Link from 'next/link';
import { intro } from '@/content/bio';
import { socials } from '@/content/site';
import { featuredProjects } from '@/content/projects';
import { getAllPosts } from '@/lib/mdx';
import { ProjectCard } from '@/components/ProjectCard';
import { PostCard } from '@/components/PostCard';
import { site } from '@/content/site';

const GREETINGS = ['Hello', 'Hola', 'नमस्ते', 'こんにちは', '你好', 'Привет'];

export default function Home() {
  const featured = featuredProjects();
  const recent = getAllPosts().slice(0, 3);

  return (
    <div className="space-y-20">
      <section>
        <p
          aria-hidden="true"
          className="text-2xl sm:text-3xl font-medium tracking-tight text-[var(--fg-muted)]"
        >
          {GREETINGS.join(' · ')}
        </p>
        <h1 className="mt-6 text-3xl sm:text-4xl font-semibold tracking-tight">
          Hi, I&apos;m Pranav.
        </h1>
        <p className="mt-3 max-w-prose text-lg leading-relaxed text-[var(--fg-muted)]">
          {intro}
        </p>
        <p className="label-mono mt-6 text-[var(--emerald)]">
          CURRENTLY — AWS S3 METADATA · {site.location.toUpperCase()}
        </p>
      </section>

      <section className="space-y-6">
        <div className="flex items-baseline justify-between">
          <h2 className="label-mono text-[var(--fg)]">Selected work</h2>
          <Link href="/projects" className="font-mono text-xs text-[var(--fg-subtle)] hover:text-[var(--fg)]">
            All projects →
          </Link>
        </div>
        <div className="space-y-6">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      {recent.length > 0 ? (
        <section className="space-y-6">
          <div className="flex items-baseline justify-between">
            <h2 className="label-mono text-[var(--fg)]">Recent writings</h2>
            <Link href="/writing" className="font-mono text-xs text-[var(--fg-subtle)] hover:text-[var(--fg)]">
              All posts →
            </Link>
          </div>
          <div className="space-y-6">
            {recent.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      ) : null}

      <section>
        <h2 className="label-mono mb-4">Elsewhere</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.label === 'Email' ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="hover:text-[var(--fg-subtle)]"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
