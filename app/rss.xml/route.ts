import { Feed } from 'feed';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { getAllPosts } from '@/lib/mdx';
import { site } from '@/content/site';
import { absoluteUrl } from '@/lib/url';

const ONE_HOUR = 60 * 60;

function readBody(slug: string): string {
  const p = path.join(process.cwd(), 'content', 'blog', `${slug}.mdx`);
  const raw = fs.readFileSync(p, 'utf8');
  return matter(raw).content;
}

export const revalidate = 3600;

export async function GET(): Promise<Response> {
  const feed = new Feed({
    title: site.name,
    description: site.description,
    id: absoluteUrl('/'),
    link: absoluteUrl('/'),
    language: 'en',
    feedLinks: { rss2: absoluteUrl('/rss.xml') },
    author: { name: site.name, email: site.email, link: site.url },
    copyright: `© ${new Date().getFullYear()} ${site.name}`,
  });

  for (const post of getAllPosts()) {
    feed.addItem({
      title: post.title,
      id: absoluteUrl(`/writing/${post.slug}`),
      link: absoluteUrl(`/writing/${post.slug}`),
      description: post.summary,
      content: readBody(post.slug),
      date: new Date(`${post.date}T00:00:00Z`),
      category: post.tags?.map((t) => ({ name: t })),
    });
  }

  return new Response(feed.rss2(), {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': `public, s-maxage=${ONE_HOUR}, stale-while-revalidate=86400`,
    },
  });
}
