# prime-portfolio — design spec

**Date:** 2026-06-05
**Author:** Pranav Kural (with Claude as collaborator)
**Status:** Approved, ready for implementation plan

## 1. Goal

Build `prime-portfolio` — a fresh, minimalist personal portfolio + blog at `pkural.ca`.

It is a redesign of two prior sites:

- `portfoliopk` — Next.js 15 / Tailwind scaffold with up-to-date data (used as the canonical source for bio, work, projects, skills).
- `pkuralca-main` — older Quarto site, formerly hosted at `pkural.ca`. Source for ~9 tech blog posts and the curated reading list.

The new site keeps that data, drops the Quarto stack and the busy emoji-laden tone, and rebuilds on a Swiss/grid visual system that reads as deliberate, calm, and engineer-credible.

## 2. Non-goals

- Not a CMS-backed site. Content lives in the repo (TypeScript + MDX).
- No commenting system, no newsletter, no contact form.
- No bright accent color or trendy gradients. Restraint is the brand.
- No project case studies for every project — only `Transac AI` and `Plamatio` to start. Others render as cards on `/projects` only.
- Not migrating the two "life" posts from the old site or the Jupyter notebook (`Deep_Learning_Textual_Data.ipynb`) at this time.

## 3. Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16, App Router, RSC by default |
| Runtime | React 19 |
| Language | TypeScript strict, `noUncheckedIndexedAccess` on |
| Styles | Tailwind v4 (CSS-first via `@theme` in `globals.css`) |
| Fonts | Geist Sans + Geist Mono via `next/font` |
| Content | Local MDX (`@next/mdx`), TS modules under `content/` |
| MDX pipeline | `remark-gfm`, `rehype-slug`, `rehype-autolink-headings`, `rehype-pretty-code` (Shiki, Vitesse Light/Dark) |
| Frontmatter | `gray-matter` |
| Reading time | `reading-time` |
| RSS/Atom | `feed` |
| Theming | `next-themes`, system-aware with manual toggle |
| Analytics | `@vercel/analytics` (cookieless) |
| Deployment | Vercel, Fluid Compute, custom domain `pkural.ca` |
| Project config | `vercel.ts` (typed, replaces `vercel.json`) |

## 4. Information architecture

### 4.1 Routes

```
/                  Homepage
/about             Bio · Now · Work · Education · Resume · Elsewhere
/projects          All projects (Highlighted · Past · Open source)
/projects/[slug]   Optional case study (notFound() if !caseStudy)
/writing           Blog index
/writing/[slug]    Post
/writing/tags/[tag] Per-tag listing
/reading           Curated reading list
/rss.xml           RSS feed (built per request, cached)
/sitemap.xml       Next.js native sitemap
/404               Custom not-found page
/blog → /writing   308 redirect via middleware
/blog/* → /writing/* (path preserved)
```

Top nav: `About · Projects · Writing · Reading`.

### 4.2 Content model

Source of truth lives in `content/`:

```
content/
  site.ts                  Site-wide: name, title, url, email, socials, location
  bio.ts                   Intro line, "Now" sentence, about paragraphs, education
  experience.ts            Work history
  projects/
    index.ts               Re-exports all projects
    transac-ai.ts          One file per project
    plamatio.ts
    qvikchat.ts
    intento.ts
    sustentia.ts
    ai-student-advisor.ts
    mealer.ts
    fitspirit.ts
    ai-skejool.ts
    helkidgro.ts
    ransac-golang.ts
  oss.ts                   LangChain, Protocol Buffers, vscode-arrow-snippets
  reading.ts               Reading list grouped by topic
  blog/
    *.mdx                  Migrated posts with normalized frontmatter
  case-studies/
    transac-ai.mdx         Long-form case study body
    plamatio.mdx
```

### 4.3 Types

```ts
// content/projects
type Project = {
  slug: string;
  name: string;
  tagline: string;            // one-liner for cards
  description: string;        // 2-3 sentences for /projects list
  tags: string[];
  href?: string;              // primary external link
  repo?: string;              // github org/repo
  npm?: string;               // npm package id
  links?: { label: string; href: string }[]; // demo, docs, etc.
  featured?: boolean;         // shows on homepage
  status: 'highlighted' | 'past';
  period?: string;            // "2024 — Present"
  caseStudy?: boolean;        // if true, /projects/[slug] renders MDX
};

// content/oss.ts
type OssContribution = {
  name: string;
  href: string;               // github link
  description: string;        // single line
};

// content/reading.ts
type Paper = { title: string; href: string; note?: string };
type ReadingGroup = { topic: string; papers: Paper[] };

// content/experience.ts
type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  href?: string;
  summary?: string;
};

// content/blog frontmatter
type PostFrontmatter = {
  title: string;
  date: string;               // YYYY-MM-DD
  summary?: string;           // shown on index
  tags?: string[];
  draft?: boolean;            // hidden in production
};
```

### 4.4 Migrating Quarto posts

A one-shot script `scripts/migrate-quarto.ts` reads the 9 tech posts from `~/workplace/projects/pkuralca-main/blog/posts/` and writes MDX equivalents to `content/blog/`. It:

- Maps `subtitle → summary`, `categories → tags`, drops `image`, `keywords`, `pagetitle`, `description-meta`, `author-meta`, `date-meta`.
- Carries over `draft: true` where present (e.g. `bias-and-variance`).
- Resolves `image:` paths and copies referenced images into `public/blog/[slug]/`.
- Skips the `.ipynb` post; logs a manual-port reminder.
- Best-effort cleanup of Quarto-specific HTML wrappers (`<div class="...">`, `<span class="fw-bold-medium">…</span>`) — a small allowlist of replacements; anything ambiguous is left as-is for hand review.

## 5. Visual system

### 5.1 Type

Geist Sans throughout, Geist Mono for metadata, labels, code, tags. No serif.

| Token | Size | Weight | Tracking | Leading |
|---|---|---|---|---|
| Display | `clamp(2.5rem, 5vw, 4rem)` | 600 | -0.02em | 1.05 |
| H2 | 1.875rem | 600 | -0.015em | 1.2 |
| H3 | 1.25rem | 500 | normal | 1.3 |
| Body | 1rem | 400 | normal | 1.7 |
| Small | 0.875rem | 400 | normal | 1.6 |
| Mono label | 0.75rem | 500 | 0.2em (uppercase) | 1.4 |

### 5.2 Color

CSS custom properties on `:root` (light) and `[data-theme="dark"]`:

```
            light          dark
--bg        #fafafa        #0a0a0a
--surface   #ffffff        #111111
--fg        #0a0a0a        #f5f5f5
--fg-muted  #525252        #a3a3a3
--fg-subtle #737373        #737373
--border    #e5e5e5        #1f1f1f
```

No bright accent. Hover/active are weight, underline, or border — never color.

### 5.3 Grid

- Page max-width: `72rem` (1152px)
- Outer gutter: `1.5rem` mobile / `2rem` desktop
- Two reusable layouts:
  - `<RailLayout>` — `lg:grid-cols-[10rem_1fr]`. Left column = sticky mono section label. Right = content. Stacks on mobile.
  - `<MetaRow>` — `sm:grid-cols-[1fr_auto]`. Item content left, mono metadata right (period, location). Stacks on mobile.

### 5.4 Distinctive moves

1. Mono section labels in the left rail, sticky on long pages.
2. `MetaRow` pattern across work, projects, and posts — a uniform rhythm.
3. Tag pills: bordered, mono lowercase, tight padding. Not pill chips.
4. Links: no underline by default; underline on hover via `text-decoration-thickness: 1px; text-underline-offset: 0.25em`.
5. Featured project cards prefixed with a faint mono index (`01.`, `02.`).

### 5.5 Code blocks

- `rehype-pretty-code` with Vitesse Light + Vitesse Dark themes (ships both, theme picks via CSS).
- Filename label strip at the top when `title="..."` is set in the fence.
- Line highlighting via `// [!code highlight]` comments.

## 6. Page layouts

### 6.1 `/`

- Name (display), one-sentence intro from `bio.ts`, mono "Currently — AWS S3 Metadata · Vancouver" strip.
- "Selected work" — 3 featured projects as `MetaRow` items (no images here). Link: "All projects →".
- "Recent writing" — 3 most recent published posts: title + mono `date · readtime`. Link: "All posts →".
- "Elsewhere" — small mono row: GitHub · LinkedIn · Email.
- Footer: `© 2026 Pranav Kural · RSS`.

### 6.2 `/about`

`<RailLayout>` page with these labels (each is also an anchor):

- **Now** — 2-3 sentences on current focus.
- **Background** — about paragraphs from portfoliopk, tone tightened.
- **Work** — `MetaRow` list, reverse-chronological. Includes AWS S3 Metadata, both BMO roles, Georgian/CARI.
- **Education** — uOttawa Hons. BSc CS, Georgian Computer Programming.
- **Resume** — small "View resume ↗" linking to `/kural-resume.pdf`.
- **Elsewhere** — Email, GitHub, LinkedIn.

### 6.3 `/projects`

Three subsections via rail labels: **Highlighted**, **Past**, **Open source**.

- Each project: index prefix (`01.`), name (linked if `href`), one-line description, tag pills, mono links row (Site · Repo · NPM · Demo).
- Top of page: mono filter strip — clicking a tag sets `?tag=` and filters in place. RSC reads the searchParam; no client filtering.

### 6.4 `/projects/[slug]`

Only renders when `caseStudy: true`. Otherwise `notFound()`.

- Top: project name (H1), tagline, mono link row, tag pills.
- Body: long-form MDX (problem · architecture · key decisions · what I'd do differently). Optional architecture image.
- Initial scope: Transac AI, Plamatio.

### 6.5 `/writing`

- H1 "Writing".
- Mono filter strip showing distinct tags from frontmatter.
- List of posts as `MetaRow`: title (link) left, `mono date · readtime` right; summary below; tag pills row underneath.
- Drafts are hidden in production builds and visible only when `process.env.NODE_ENV !== 'production'`.

### 6.6 `/writing/[slug]`

- Top: mono `← Writing` link, then `date · readtime` strip, then H1, then tag pills.
- Body: prose column max-width `38rem`. Links underlined on hover only.
- Sticky right-rail TOC on `lg+` (auto-built from `h2`/`h3` via `rehype-slug`). Collapses on smaller screens.
- After body: small mono row — "Edit on GitHub" (links to the MDX file on GitHub) + "Discuss" (mailto with subject prefilled).

### 6.7 `/writing/tags/[tag]`

Same shell as `/writing` but pre-filtered. Static-generated for every tag.

### 6.8 `/reading`

- H1 "Reading list", one-sentence intro.
- Per-topic `RailLayout` sections (`General`, `Privacy & Security`, `NLP`, `Other`).
- Each topic body: `<ul>` of papers — title (external link) and optional mono note.

### 6.9 `/404`

Mono `404`, sentence, "← Home" link. Matches site type.

## 7. Components

```
components/
  Nav.tsx              About · Projects · Writing · Reading + theme toggle
  Footer.tsx           Single line
  RailLayout.tsx       Left rail + content
  MetaRow.tsx          Content + right metadata
  TagPill.tsx          <a> or <span> based on linkable
  ProjectCard.tsx      One row of /projects
  PostCard.tsx         One row of /writing
  ThemeToggle.tsx      System / light / dark cycle
  Toc.tsx              Sticky table of contents
  Mdx.tsx              Component map for MDX (a, h2, h3, code, pre, callout, ...)
```

## 8. Routing & redirects

`middleware.ts` runs on Vercel Functions (Fluid Compute, the current default — middleware is no longer edge-only). Single rule:

```
/blog        → 308 → /writing
/blog/:path* → 308 → /writing/:path*
```

This preserves any external links pointing at the old Quarto blog URLs.

## 9. SEO & metadata

- Per-page `generateMetadata` with title template ("%s · Pranav Kural"), description, canonical, OG image.
- JSON-LD `Person` on `/`, `BlogPosting` on each post.
- Sitemap auto-generated from MDX file list + static routes (`app/sitemap.ts`).
- RSS at `/rss.xml` includes title, summary, link, date, tags, full HTML body for each post; built per request and cached for 1 hour via Next.js cache (`cacheLife`).

## 10. Dynamic OG images

`app/og/route.tsx` returns an `ImageResponse` with:

- Near-black background.
- `Pranav Kural` in Geist Sans 32px top-left.
- Page-specific title in Geist Sans 64px center, max-width 80% with line-clamp.
- Faint mono date or tag list bottom-left where applicable.

Each page's `generateMetadata` constructs the OG URL.

## 11. Accessibility

- `<a href="#main">Skip to content</a>` first focusable element.
- Theme toggle: `<button aria-pressed>`, no FOUC via blocking `<script>` in `<head>` that reads `localStorage`/`prefers-color-scheme` and sets `data-theme` before paint.
- TagPill: `<a>` only when linked, `<span>` otherwise — no nested interactive.
- Code blocks: `<pre>` with `aria-label` for language.
- Color contrast: every fg/bg pair AAA (mono palette helps).
- Focus-visible: `outline: 1px solid var(--fg); outline-offset: 2px`.

## 12. Performance budgets

| Metric | Target |
|---|---|
| Lighthouse (mobile) | ≥ 95 across categories |
| LCP (4G simulated) | < 1.5s |
| CLS | 0 |
| `/` JS payload | < 30kb gzipped |
| Page weight `/` | < 100kb total |

## 13. Testing

- TypeScript strict + ESLint as the primary safety net.
- One Playwright smoke test in CI:
  1. Navigate `/`.
  2. Click first post in "Recent writing" → assert post H1.
  3. Back; click first project → assert link target opens.
  4. Click first tag in `/writing` → assert filtered list.
  5. Toggle dark mode → assert `data-theme="dark"` on `<html>`.
- No unit tests at this stage.

## 14. Deployment

- Vercel project linked to GitHub repo.
- Production branch: `main`. Preview deploys for every PR.
- Domain: `pkural.ca` via Vercel Domains; DNS migrated at cutover (the old Quarto site can be archived or set to a 301 to the new site).
- `vercel.ts` for project config.
- `@vercel/analytics` + `<Analytics />` in root layout.

## 15. Out-of-scope (deliberately deferred)

- Project case studies for projects beyond Transac AI and Plamatio.
- Migrating the two `life/` posts.
- Notebook posts (`.ipynb`).
- Newsletter signup.
- A search UI for posts (low value at < 50 posts).
- i18n.

## 16. Open items

None at write-time. Any new question should be raised before implementation begins so the spec stays the source of truth.
