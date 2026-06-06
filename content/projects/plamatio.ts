import type { Project } from '@/lib/types';

export const plamatio: Project = {
  slug: 'plamatio',
  name: 'Plamatio',
  tagline:
    'Production-quality e-commerce platform — Go/PostgreSQL backend, Next.js/Redux frontend, Kafka data streams.',
  description:
    'Scalable distributed backend (Go + PostgreSQL + Redis cache), TypeScript/Next.js/Redux frontend with Clerk auth and Stripe payments, and an Apache Kafka pipeline for real-time analytics and observability. Open-source.',
  tags: ['Go', 'PostgreSQL', 'Next.js', 'Kafka', 'CI/CD'],
  repo: 'pranav-kural/plamatio-backend',
  links: [
    { label: 'Site', href: 'https://plamatio.pkural.ca' },
    { label: 'Frontend', href: 'https://github.com/pranav-kural/plamatio-frontend' },
    { label: 'Backend', href: 'https://github.com/pranav-kural/plamatio-backend' },
  ],
  featured: true,
  status: 'highlighted',
  period: '2024',
  caseStudy: true,
};
