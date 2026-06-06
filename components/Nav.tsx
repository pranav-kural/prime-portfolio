import Link from 'next/link';
import { site } from '@/content/site';
import { ThemeToggle } from './ThemeToggle';

const links = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/writing', label: 'Writing' },
  { href: '/reading', label: 'Reading' },
];

export function Nav() {
  return (
    <header className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-[var(--container-page)] px-6 lg:px-8 py-5 flex items-center justify-between gap-4">
        <Link href="/" className="font-medium tracking-tight">
          {site.name}
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-[var(--fg-muted)] hover:text-[var(--fg)]">
              {l.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
