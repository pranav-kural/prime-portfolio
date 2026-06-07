import { site } from '@/content/site';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--border)] mt-24">
      <div className="mx-auto max-w-[var(--container-page)] px-6 lg:px-8 py-8 flex items-center justify-between font-mono text-xs text-[var(--fg-subtle)]">
        <span>© {year} {site.name}</span>
        <a href="/rss.xml" className="hover:text-[var(--emerald)]">RSS</a>
      </div>
    </footer>
  );
}
