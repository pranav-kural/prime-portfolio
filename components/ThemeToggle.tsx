'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

function readTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const attr = document.documentElement.getAttribute('data-theme');
  return attr === 'dark' ? 'dark' : 'light';
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Defer to post-hydration: read what ThemeScript already set on <html>
    // and mark mounted so we render the real toggle (avoiding hydration mismatch).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setTheme(readTheme());
  }, []);

  function toggle() {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {}
    setTheme(next);
  }

  if (!mounted) {
    // Render a placeholder of equal width to avoid layout shift
    return (
      <span className="font-mono text-xs text-[var(--fg-subtle)] w-12 inline-block text-right">
        …
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={theme === 'dark'}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      className="font-mono text-xs uppercase tracking-wider text-[var(--fg-subtle)] hover:text-[var(--cyan)] transition-colors"
    >
      {theme === 'light' ? 'dark' : 'light'}
    </button>
  );
}
