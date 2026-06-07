import Link from 'next/link';
import { tagColor, tagSlug } from '@/lib/tags';

type Variant = 'project' | 'post' | 'static';

const baseClass =
  'inline-block font-mono text-[10px] uppercase tracking-wider border rounded px-1.5 py-0.5';
const interactiveClass = 'hover:opacity-80 transition-opacity';

export function TagPill({ tag, variant = 'static' }: { tag: string; variant?: Variant }) {
  const color = tagColor(tag);
  const colorClass = `tag-${color}`;
  const className =
    variant === 'static'
      ? `${baseClass} ${colorClass}`
      : `${baseClass} ${colorClass} ${interactiveClass}`;

  if (variant === 'static') {
    return <span className={className}>{tag}</span>;
  }
  if (variant === 'post') {
    return (
      <Link href={`/writing/tags/${tagSlug(tag)}`} className={className}>
        {tag}
      </Link>
    );
  }
  return (
    <Link href={`/projects?tag=${encodeURIComponent(tagSlug(tag))}`} className={className}>
      {tag}
    </Link>
  );
}
