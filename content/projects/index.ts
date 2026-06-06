import type { Project } from '@/lib/types';
import { transacAi } from './transac-ai';
import { plamatio } from './plamatio';
import { qvikchat } from './qvikchat';
import { intento } from './intento';
import { sustentia } from './sustentia';
import { aiStudentAdvisor } from './ai-student-advisor';
import { mealer } from './mealer';
import { fitspirit } from './fitspirit';
import { aiSkejool } from './ai-skejool';
import { helkidgro } from './helkidgro';
import { ransacGolang } from './ransac-golang';

export const allProjects: Project[] = [
  transacAi,
  plamatio,
  qvikchat,
  intento,
  sustentia,
  aiStudentAdvisor,
  mealer,
  fitspirit,
  aiSkejool,
  helkidgro,
  ransacGolang,
];

export function highlightedProjects(): Project[] {
  return allProjects.filter((p) => p.status === 'highlighted');
}

export function pastProjects(): Project[] {
  return allProjects.filter((p) => p.status === 'past');
}

export function featuredProjects(): Project[] {
  return allProjects.filter((p) => p.featured);
}

export function projectBySlug(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}
