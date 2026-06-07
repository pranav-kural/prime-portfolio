import 'server-only';
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(process.cwd(), 'content', 'case-studies');

export function caseStudyPath(slug: string): string {
  return path.join(DIR, `${slug}.mdx`);
}

export function caseStudyExists(slug: string): boolean {
  return fs.existsSync(caseStudyPath(slug));
}
