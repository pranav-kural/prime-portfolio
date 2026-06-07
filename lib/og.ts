import { absoluteUrl } from './url';

export function ogImageUrl(title: string, kicker?: string): string {
  const params = new URLSearchParams();
  params.set('title', title);
  if (kicker) params.set('kicker', kicker);
  return absoluteUrl(`/og?${params.toString()}`);
}
