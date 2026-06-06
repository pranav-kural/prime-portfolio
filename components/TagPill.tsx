import Link from 'next/link';
import { tagSlug } from '@/lib/tags';

type Variant = 'project' | 'post' | 'static';

const baseClass =
  'inline-block font-mono text-[10px] uppercase tracking-wider border border-[var(--border)] rounded px-1.5 py-0.5 text-[var(--fg-subtle)]';
const linkClass = `${baseClass} hover:text-[var(--fg)] hover:border-[var(--fg)] transition-colors`;

export function TagPill({ tag, variant = 'static' }: { tag: string; variant?: Variant }) {
  if (variant === 'static') {
    return <span className={baseClass}>{tag}</span>;
  }
  if (variant === 'post') {
    return (
      <Link href={`/writing/tags/${tagSlug(tag)}`} className={linkClass}>
        {tag}
      </Link>
    );
  }
  // 'project' — projects filter on the same page via ?tag=
  return (
    <Link href={`/projects?tag=${encodeURIComponent(tagSlug(tag))}`} className={linkClass}>
      {tag}
    </Link>
  );
}
