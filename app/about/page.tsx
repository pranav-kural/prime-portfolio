import type { Metadata } from 'next';
import { background, education, now } from '@/content/bio';
import { experience } from '@/content/experience';
import { socials } from '@/content/site';
import { RailLayout } from '@/components/RailLayout';
import { MetaRow } from '@/components/MetaRow';
import { ogImageUrl } from '@/lib/og';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Pranav Kural — software engineer at AWS.',
  openGraph: {
    title: 'About',
    description: 'About Pranav Kural — software engineer at AWS.',
    images: [ogImageUrl('About', 'PRANAV KURAL')],
  },
};

export default function AboutPage() {
  return (
    <RailLayout
      sections={[
        {
          id: 'now',
          label: 'Now',
          children: <p className="leading-7">{now}</p>,
        },
        {
          id: 'background',
          label: 'Background',
          children: (
            <div className="space-y-4 leading-7">
              {background.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          ),
        },
        {
          id: 'work',
          label: 'Work',
          children: (
            <ol className="space-y-8">
              {experience.map((e, i) => (
                <li key={i}>
                  <MetaRow
                    primary={
                      <span>
                        {e.role}
                        <span className="text-[var(--fg-subtle)]"> · </span>
                        {e.href ? (
                          <a href={e.href} target="_blank" rel="noopener noreferrer">
                            {e.company}
                          </a>
                        ) : (
                          e.company
                        )}
                      </span>
                    }
                    meta={
                      <span>
                        {e.period}
                        {e.location ? ` · ${e.location}` : ''}
                      </span>
                    }
                  >
                    {e.summary ? <p>{e.summary}</p> : null}
                  </MetaRow>
                </li>
              ))}
            </ol>
          ),
        },
        {
          id: 'education',
          label: 'Education',
          children: (
            <ol className="space-y-6">
              {education.map((e) => (
                <li key={e.school}>
                  <MetaRow
                    primary={
                      <span>
                        {e.school}
                        <span className="text-[var(--fg-subtle)]"> — </span>
                        {e.degree}
                      </span>
                    }
                    meta={e.period}
                  />
                </li>
              ))}
            </ol>
          ),
        },
        {
          id: 'resume',
          label: 'Resume',
          children: (
            <p>
              <a
                href="/kural-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-[3px] decoration-[var(--border)] hover:decoration-[var(--fg)]"
              >
                View resume ↗
              </a>
            </p>
          ),
        },
        {
          id: 'elsewhere',
          label: 'Elsewhere',
          children: (
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.label === 'Email' ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="hover:text-[var(--fg-subtle)]"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ),
        },
      ]}
    />
  );
}
