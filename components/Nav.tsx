import Link from 'next/link';
import { site } from '@/content/site';
import { ThemeToggle } from './ThemeToggle';

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`fill-current ${className ?? ''}`}
    >
      <path d="M12 .5C5.73.5.66 5.57.66 11.84c0 5.02 3.25 9.27 7.76 10.78.57.1.78-.25.78-.55 0-.27-.01-1-.02-1.96-3.16.69-3.83-1.52-3.83-1.52-.52-1.31-1.27-1.66-1.27-1.66-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.52-.29-5.18-1.26-5.18-5.62 0-1.24.44-2.26 1.17-3.06-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.17.91-.25 1.88-.38 2.85-.39.97 0 1.94.13 2.85.39 2.18-1.48 3.13-1.17 3.13-1.17.62 1.57.23 2.73.11 3.02.73.8 1.17 1.82 1.17 3.06 0 4.37-2.66 5.33-5.2 5.61.41.35.78 1.05.78 2.12 0 1.53-.01 2.77-.01 3.15 0 .3.21.66.79.55 4.51-1.51 7.75-5.76 7.75-10.78C23.34 5.57 18.27.5 12 .5z" />
    </svg>
  );
}

const links = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/writing', label: 'Writings' },
  { href: '/reading', label: 'Readings' },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur supports-[backdrop-filter]:bg-[var(--bg)]/70">
      <div className="mx-auto max-w-[var(--container-page)] px-6 lg:px-8 py-5 flex items-center justify-between gap-4">
        <Link href="/" className="text-base font-medium tracking-tight">
          {site.name}
        </Link>
        <nav className="flex items-center gap-6 text-base">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-[var(--fg)] hover:text-[var(--cyan)]">
              {l.label}
            </Link>
          ))}
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center text-[var(--fg)] hover:text-[var(--cyan)] hover:no-underline transition-colors"
          >
            <GithubIcon className="size-5" />
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
