import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const SOURCE = '/Users/pkural/workplace/projects/pkuralca-main/blog/posts';
const TARGET_DIR = path.join(process.cwd(), 'content', 'blog');
const PUBLIC_BLOG = path.join(process.cwd(), 'public', 'blog');

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const SKIP_KEYS = new Set([
  'image',
  'keywords',
  'pagetitle',
  'description-meta',
  'author-meta',
  'date-meta',
  'subtitle',
  'categories',
  'date-modified',
  'author',
  'table-of-contents',
  'toc',
]);

type FrontmatterIn = Record<string, unknown>;
type FrontmatterOut = {
  title: string;
  date: string;
  summary?: string;
  tags?: string[];
  draft?: boolean;
};

function asString(v: unknown): string | undefined {
  return typeof v === 'string' ? v : undefined;
}

function asStringArray(v: unknown): string[] | undefined {
  if (Array.isArray(v)) return v.filter((x): x is string => typeof x === 'string');
  return undefined;
}

function isoDate(v: unknown): string | undefined {
  if (!v) return undefined;
  const s = v instanceof Date ? v.toISOString().slice(0, 10) : asString(v);
  if (!s) return undefined;
  // Handle "2024-09-24" or with time. Trim to YYYY-MM-DD.
  const m = /^(\d{4}-\d{2}-\d{2})/.exec(s);
  return m ? m[1] : undefined;
}

function transformFrontmatter(input: FrontmatterIn): FrontmatterOut {
  const title = asString(input['title']) ?? 'Untitled';
  const date =
    isoDate(input['date']) ??
    isoDate(input['date-meta']) ??
    isoDate(input['date-modified']) ??
    '1970-01-01';
  const summary = asString(input['subtitle']) ?? asString(input['description-meta']);
  const tags = asStringArray(input['categories']);
  const draft = input['draft'] === true;
  const out: FrontmatterOut = { title, date };
  if (summary) out.summary = summary;
  if (tags?.length) out.tags = tags;
  if (draft) out.draft = true;
  return out;
}

function rewriteImagePaths(content: string, slug: string, sourceDir: string): string {
  // Match `![alt](path)` and `<img src="path"`
  return content
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (m, alt, p) => {
      const newPath = relocateImage(p, slug, sourceDir);
      return `![${alt}](${newPath})`;
    })
    .replace(/<img\s+[^>]*src=["']([^"']+)["'][^>]*>/g, (m, p) => {
      const newPath = relocateImage(p, slug, sourceDir);
      return m.replace(p, newPath);
    });
}

function relocateImage(src: string, slug: string, sourceDir: string): string {
  if (/^https?:\/\//.test(src) || src.startsWith('/')) {
    // Leave external/absolute paths alone (we'll copy /assets/ images separately)
    if (src.startsWith('/assets/')) {
      const fromAbs = path.join('/Users/pkural/workplace/projects/pkuralca-main', src);
      const filename = path.basename(src);
      const dest = path.join(PUBLIC_BLOG, slug, filename);
      copyIfExists(fromAbs, dest);
      return `/blog/${slug}/${filename}`;
    }
    return src;
  }
  const filename = path.basename(src);
  const fromRel = path.join(sourceDir, src);
  const dest = path.join(PUBLIC_BLOG, slug, filename);
  copyIfExists(fromRel, dest);
  return `/blog/${slug}/${filename}`;
}

function copyIfExists(from: string, to: string): void {
  if (!fs.existsSync(from)) {
    console.warn(`  ! missing image: ${from}`);
    return;
  }
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
}

function cleanupQuartoHtml(content: string): string {
  // Remove common Quarto HTML wrappers; conservative — only safe replacements
  let s = content;
  // <div class="..."> ... </div> with class only — strip wrapper, keep inner
  s = s.replace(/<div\s+class="[^"]*">\s*/g, '');
  s = s.replace(/<\/div>\s*/g, '');
  // <span class="fw-bold-medium">X</span> → **X**
  s = s.replace(/<span\s+class="fw-bold-medium">([^<]+)<\/span>/g, '**$1**');
  // <span class="text-muted ...">X</span> → X
  s = s.replace(/<span\s+class="text-muted[^"]*">([^<]+)<\/span>/g, '$1');
  return s;
}

function buildMdx(fm: FrontmatterOut, body: string): string {
  const ordered: Record<string, unknown> = {
    title: fm.title,
    date: fm.date,
  };
  if (fm.summary) ordered['summary'] = fm.summary;
  if (fm.tags?.length) ordered['tags'] = fm.tags;
  if (fm.draft) ordered['draft'] = true;
  return matter.stringify(`\n${body.trim()}\n`, ordered);
}

function migrateOne(slug: string, qmdPath: string, sourceDir: string): void {
  const raw = fs.readFileSync(qmdPath, 'utf8');
  const parsed = matter(raw);
  const fm = transformFrontmatter(parsed.data as FrontmatterIn);
  const body0 = parsed.content;
  const body1 = rewriteImagePaths(body0, slug, sourceDir);
  const body2 = cleanupQuartoHtml(body1);
  const out = buildMdx(fm, body2);
  fs.mkdirSync(TARGET_DIR, { recursive: true });
  fs.writeFileSync(path.join(TARGET_DIR, `${slug}.mdx`), out, 'utf8');
  console.log(`  ✓ ${slug}.mdx (${fm.draft ? 'draft' : 'published'})`);
}

function main(): void {
  if (!fs.existsSync(SOURCE)) {
    console.error(`Source not found: ${SOURCE}`);
    process.exit(1);
  }
  const entries = fs.readdirSync(SOURCE, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const slug = entry.name;
    const dir = path.join(SOURCE, slug);
    const qmd = path.join(dir, 'index.qmd');
    if (fs.existsSync(qmd)) {
      console.log(`Migrating ${slug}…`);
      migrateOne(slug, qmd, dir);
      continue;
    }
    // ml-ai-malware-ransomware uses malware-ransomware.qmd
    const alt = fs
      .readdirSync(dir)
      .find((f) => f.endsWith('.qmd') && !f.startsWith('_'));
    if (alt) {
      console.log(`Migrating ${slug} (alt: ${alt})…`);
      migrateOne(slug, path.join(dir, alt), dir);
      continue;
    }
    const ipynb = fs.readdirSync(dir).find((f) => f.endsWith('.ipynb'));
    if (ipynb) {
      console.log(`Skipping ${slug}: notebook posts deferred (${ipynb}).`);
      continue;
    }
    console.warn(`Skipping ${slug}: no .qmd or .ipynb found.`);
  }
  console.log('Done.');
}

main();
