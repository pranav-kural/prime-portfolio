import type { Project } from '@/lib/types';

export const aiStudentAdvisor: Project = {
  slug: 'ai-student-advisor',
  name: 'AI Student Advisor',
  tagline:
    'RAG-based conversational AI for academic queries, course selection, and career guidance.',
  description:
    'University of Ottawa capstone. Architected the full AI component: ingestion from public university sources, embedding generation, vector storage (Pinecone, Mongo), and a custom LangChain executor pipeline with multi-model support (GPT-4, PaLM 2, Llama 2 Chat).',
  tags: ['RAG', 'LangChain', 'OpenAI', 'Pinecone', 'Capstone'],
  repo: 'AI-Student-Advisor',
  links: [{ label: 'Repos', href: 'https://github.com/orgs/AI-Student-Advisor/repositories' }],
  status: 'highlighted',
  period: '2024',
};
