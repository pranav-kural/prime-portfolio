import type { MetadataRoute } from 'next';
import { allProjects } from '@/content/projects';
import { getAllPosts, getAllTags } from '@/lib/mdx';
import { tagSlug } from '@/lib/tags';
import { absoluteUrl } from '@/lib/url';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['/', '/about', '/projects', '/writing', '/reading'].map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date(),
  }));

  const projectRoutes = allProjects
    .filter((p) => p.caseStudy)
    .map((p) => ({
      url: absoluteUrl(`/projects/${p.slug}`),
      lastModified: new Date(),
    }));

  const postRoutes = getAllPosts().map((p) => ({
    url: absoluteUrl(`/writing/${p.slug}`),
    lastModified: new Date(`${p.date}T00:00:00Z`),
  }));

  const tagRoutes = getAllTags().map((t) => ({
    url: absoluteUrl(`/writing/tags/${tagSlug(t)}`),
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes, ...tagRoutes];
}
