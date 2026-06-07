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

const TAG_PALETTE = ['emerald', 'sage', 'cyan', 'purple'] as const;
export type TagColor = (typeof TAG_PALETTE)[number];

export function tagColor(tag: string): TagColor {
  let hash = 0;
  for (let i = 0; i < tag.length; i++) {
    hash = (hash * 31 + tag.charCodeAt(i)) | 0;
  }
  return TAG_PALETTE[Math.abs(hash) % TAG_PALETTE.length] as TagColor;
}
