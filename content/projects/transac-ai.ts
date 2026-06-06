import type { Project } from '@/lib/types';

export const transacAi: Project = {
  slug: 'transac-ai',
  name: 'Transac AI',
  tagline:
    'Multi-cloud Kubernetes microservices that turn transactional data into real-time, natural-language insights using LLMs.',
  description:
    'A distributed system across GKE and AWS Lambda that uses fine-tuned LLMs to generate compliance, risk, and fraud insights from streaming transactional data. gRPC + Connect RPC + Kafka + GraphQL across services in Python, Go, and TypeScript.',
  tags: ['Kubernetes', 'GenAI', 'gRPC', 'Kafka', 'GraphQL', 'Microservices'],
  href: 'https://transacai.pkural.ca',
  links: [
    { label: 'GitHub org', href: 'https://github.com/transac-ai' },
    { label: 'Demo', href: 'https://transacai.pkural.ca/demo/overview' },
  ],
  featured: true,
  status: 'highlighted',
  period: '2024 — Present',
  caseStudy: true,
};
