import type { Social } from '@/lib/types';

export const site = {
  name: 'Pranav Kural',
  title: 'Software Engineer',
  description:
    'Software engineer at AWS. Distributed systems, GenAI tooling, full-stack apps.',
  url: 'https://pkural.ca',
  email: 'hello@pkural.ca',
  location: 'Vancouver, BC',
  github: 'https://github.com/pranav-kural',
  linkedin: 'https://www.linkedin.com/in/pranavkural/',
  // Used by /writing/[slug] "Edit on GitHub" link
  repoUrl: 'https://github.com/pranav-kural/prime-portfolio',
} as const;

export const socials: Social[] = [
  { label: 'GitHub', href: site.github },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Email', href: `mailto:${site.email}` },
];
