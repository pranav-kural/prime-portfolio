import readingTimeLib from 'reading-time';

export function formatReadingTime(text: string): string {
  const stats = readingTimeLib(text);
  const minutes = Math.max(1, Math.round(stats.minutes));
  return `${minutes} min read`;
}
