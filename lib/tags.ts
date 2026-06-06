export function tagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function tagDisplay(slugOrTag: string): string {
  return slugOrTag.replace(/-/g, ' ');
}
