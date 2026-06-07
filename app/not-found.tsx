import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: '404' };

export default function NotFound() {
  return (
    <div className="py-16 space-y-6">
      <p className="font-mono text-6xl text-[var(--fg-subtle)]">404</p>
      <p className="text-lg text-[var(--fg-muted)]">This page doesn&apos;t exist.</p>
      <p>
        <Link href="/" className="font-mono text-sm hover:underline">
          ← Home
        </Link>
      </p>
    </div>
  );
}
