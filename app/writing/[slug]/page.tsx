import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPosts, getPostMeta } from '@/lib/mdx';
import { TagPill } from '@/components/TagPill';
import { MdxBody } from '@/components/Mdx';
import { Toc } from '@/components/Toc';
import { site } from '@/content/site';
import { ogImageUrl } from '@/lib/og';

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostMeta(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary ?? site.description,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: 'article',
      publishedTime: `${post.date}T00:00:00Z`,
      tags: post.tags,
      images: [ogImageUrl(post.title, 'WRITING')],
    },
  };
}

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPostMeta(slug);
  if (!post) notFound();

  const { default: Post } = await import(`@/content/blog/${slug}.mdx`);
  const editUrl = `${site.repoUrl}/edit/main/content/blog/${slug}.mdx`;
  const discussUrl = `mailto:${site.email}?subject=${encodeURIComponent(`Re: ${post.title}`)}`;

  return (
    <div className="lg:grid lg:grid-cols-[1fr_14rem] lg:gap-12">
      <article className="space-y-6 min-w-0">
        <header className="space-y-3">
          <p className="label-mono">
            <Link href="/writing" className="hover:text-[var(--sage-fg)]">← Writings</Link>
          </p>
          <p className="font-mono text-xs text-[var(--fg-subtle)]">
            {formatDate(post.date)} · {post.readingTime}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
            {post.title}
          </h1>
          {post.tags?.length ? (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {post.tags.map((t) => (
                <TagPill key={t} tag={t} variant="post" />
              ))}
            </div>
          ) : null}
        </header>
        <MdxBody wide>
          <Post />
        </MdxBody>
        <footer className="border-t border-[var(--border)] pt-6 mt-12 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-[var(--fg-subtle)]">
          <a href={editUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--fg)]">
            Edit on GitHub ↗
          </a>
          <a href={discussUrl} className="hover:text-[var(--fg)]">
            Discuss
          </a>
        </footer>
      </article>
      <aside className="hidden lg:block">
        <div className="sticky top-20">
          <Toc />
        </div>
      </aside>
    </div>
  );
}
