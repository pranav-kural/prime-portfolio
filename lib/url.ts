import { site } from '@/content/site';

const FALLBACK = site.url;

export function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? FALLBACK;
}

export function absoluteUrl(path: string): string {
  const base = siteUrl().replace(/\/$/, '');
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${base}${p}`;
}
