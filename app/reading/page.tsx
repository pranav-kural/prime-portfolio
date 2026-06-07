import type { Metadata } from 'next';
import { readingList } from '@/content/reading';
import { RailLayout } from '@/components/RailLayout';
import { ogImageUrl } from '@/lib/og';

export const metadata: Metadata = {
  title: 'Reading',
  description: 'A curated list of papers worth reading on AI, ML, NLP, and security.',
  openGraph: {
    title: 'Reading list',
    description: 'A curated list of papers worth reading.',
    images: [ogImageUrl('Reading list', 'PRANAV KURAL')],
  },
};

export default function ReadingPage() {
  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <h1 className="h-display">Reading list</h1>
        <p className="text-lg text-[var(--fg-muted)] max-w-prose">
          Papers I keep coming back to, grouped by topic. Mostly AI/ML, with a side of privacy and security.
        </p>
      </header>

      <RailLayout
        sections={readingList.map((group) => ({
          id: group.topic.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          label: group.topic,
          children: (
            <ul className="space-y-3">
              {group.papers.map((paper) => (
                <li key={paper.href}>
                  <a
                    href={paper.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-[3px]"
                  >
                    {paper.title} ↗
                  </a>
                  {paper.note ? (
                    <span className="ml-2 font-mono text-xs text-[var(--fg-subtle)]">
                      — {paper.note}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          ),
        }))}
      />
    </div>
  );
}
