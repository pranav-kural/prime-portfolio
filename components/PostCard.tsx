import Link from 'next/link';
import type { PostMeta } from '@/lib/types';
import { MetaRow } from './MetaRow';
import { TagPill } from './TagPill';

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="border-t border-[var(--border)] pt-6">
      <MetaRow
        primary={
          <h3 className="text-lg">
            <Link href={`/writing/${post.slug}`}>{post.title}</Link>
          </h3>
        }
        meta={
          <span>
            {formatDate(post.date)} · {post.readingTime}
          </span>
        }
      >
        {post.summary ? <p>{post.summary}</p> : null}
        {post.tags?.length ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <TagPill key={tag} tag={tag} variant="post" />
            ))}
          </div>
        ) : null}
      </MetaRow>
    </article>
  );
}
