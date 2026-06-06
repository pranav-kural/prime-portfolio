import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { formatReadingTime } from './reading-time';
import type { PostFrontmatter, PostMeta } from './types';

const POSTS_DIR = path.join(process.cwd(), 'content', 'blog');

function readPostFile(slug: string): { frontmatter: PostFrontmatter; content: string } {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, 'utf8');
  const parsed = matter(raw);
  return {
    frontmatter: parsed.data as PostFrontmatter,
    content: parsed.content,
  };
}

function isPublished(frontmatter: PostFrontmatter): boolean {
  if (process.env.NODE_ENV === 'production') {
    return frontmatter.draft !== true;
  }
  return true;
}

export function listPostSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''));
}

export function getPostMeta(slug: string): PostMeta | null {
  try {
    const { frontmatter, content } = readPostFile(slug);
    if (!isPublished(frontmatter)) return null;
    return {
      ...frontmatter,
      slug,
      readingTime: formatReadingTime(content),
    };
  } catch {
    return null;
  }
}

export function getAllPosts(): PostMeta[] {
  return listPostSlugs()
    .map((slug) => getPostMeta(slug))
    .filter((p): p is PostMeta => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostsByTag(tag: string): PostMeta[] {
  const target = tag.toLowerCase();
  return getAllPosts().filter((p) => p.tags?.some((t) => t.toLowerCase() === target));
}

export function getAllTags(): string[] {
  const seen = new Set<string>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags ?? []) seen.add(tag);
  }
  return [...seen].sort();
}

/** Read the raw MDX content for a slug. Throws if missing. */
export function getPostContent(slug: string): { frontmatter: PostFrontmatter; content: string } {
  return readPostFile(slug);
}
