import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPosts, getAllTags } from '@/lib/mdx';
import { PostCard } from '@/components/PostCard';
import { tagSlug, tagDisplay } from '@/lib/tags';

type Params = { tag: string };

export async function generateStaticParams(): Promise<Params[]> {
  return getAllTags().map((t) => ({ tag: tagSlug(t) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { tag } = await params;
  return {
    title: `Writings · ${tagDisplay(tag)}`,
    description: `Posts tagged "${tagDisplay(tag)}".`,
  };
}

export default async function TagPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { tag: slug } = await params;
  const posts = getAllPosts().filter((p) =>
    p.tags?.some((t) => tagSlug(t) === slug),
  );
  if (posts.length === 0) notFound();

  return (
    <div className="space-y-12">
      <header className="space-y-3">
        <p className="label-mono">
          <Link href="/writing" className="hover:text-[var(--sage-fg)]">← Writings</Link>
        </p>
        <h1 className="h-display">{tagDisplay(slug)}</h1>
        <p className="text-[var(--fg-muted)]">{posts.length} post{posts.length === 1 ? '' : 's'}</p>
      </header>
      <div className="space-y-6">
        {posts.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
    </div>
  );
}
