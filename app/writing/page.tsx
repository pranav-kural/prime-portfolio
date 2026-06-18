import type { Metadata } from 'next';
import { getAllPosts, getAllTags } from '@/lib/mdx';
import { PostCard } from '@/components/PostCard';
import { TagPill } from '@/components/TagPill';
import { ogImageUrl } from '@/lib/og';

export const metadata: Metadata = {
  title: 'Writings',
  description: 'Notes on distributed systems, GenAI, and software engineering.',
  openGraph: {
    title: 'Writings',
    description: 'Notes on distributed systems, GenAI, and software engineering.',
    images: [ogImageUrl('Writings', 'PRANAV KURAL')],
  },
};

export default function WritingPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <h1 className="h-display">Writings</h1>
        <p className="text-lg text-[var(--fg-muted)] max-w-prose">
          Notes on distributed systems, GenAI tooling, and whatever I&apos;m debugging that week.
        </p>
        {tags.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="label-mono mr-2">Filter</span>
            {tags.map((t) => (
              <TagPill key={t} tag={t} variant="post" />
            ))}
          </div>
        ) : null}
      </header>

      {posts.length === 0 ? (
        <p className="text-[var(--fg-muted)]">No posts yet.</p>
      ) : (
        <div className="space-y-6">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      )}
    </div>
  );
}
