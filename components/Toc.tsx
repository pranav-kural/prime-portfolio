'use client';

import { useEffect, useState } from 'react';

type Heading = { id: string; text: string; level: 2 | 3 };

export function Toc() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>('article h2[id], article h3[id]'),
    );
    if (nodes.length === 0) return;

    const list: Heading[] = nodes.map((n) => ({
      id: n.id,
      text: n.innerText,
      level: n.tagName === 'H2' ? 2 : 3,
    }));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '0px 0px -70% 0px', threshold: 0 },
    );
    nodes.forEach((n) => observer.observe(n));

    const id = window.requestAnimationFrame(() => setHeadings(list));
    return () => {
      window.cancelAnimationFrame(id);
      observer.disconnect();
    };
  }, []);

  if (headings.length === 0) return null;

  return (
    <nav aria-label="Table of contents" className="space-y-2 text-sm">
      <p className="label-mono">On this page</p>
      <ul className="space-y-1.5">
        {headings.map((h) => (
          <li key={h.id} className={h.level === 3 ? 'pl-4' : ''}>
            <a
              href={`#${h.id}`}
              className={
                active === h.id
                  ? 'text-[var(--emerald)] font-medium'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
