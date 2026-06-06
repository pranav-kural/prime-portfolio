# prime-portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build `pkural.ca` — a Next.js 16 minimalist portfolio + MDX blog with Swiss/grid visual system, dark mode, RSS, and dynamic OG images, deployed to Vercel.

**Architecture:** Static-first Next.js 16 App Router site. Content lives in repo (TypeScript modules in `content/`, MDX files in `content/blog/` and `content/case-studies/`). RSC default; minimal client JS (only theme toggle and analytics). Tailwind v4 with CSS-first `@theme` config. Existing Quarto posts migrated by a one-shot script.

**Tech Stack:** Next.js 16, React 19, TypeScript strict, Tailwind v4, `@next/mdx`, `gray-matter`, `reading-time`, `rehype-pretty-code` (Shiki/Vitesse), `next-themes`, `feed`, `@vercel/analytics`, Playwright (smoke test).

**Reference data sources** (read-only — never modify):
- `/Volumes/workplace/projects/portfoliopk/` — current data (`lib/site.ts`, `lib/content.ts`)
- `/Users/pkural/workplace/projects/pkuralca-main/` — old Quarto site (blog posts in `blog/posts/*/index.qmd`, reading list in `research/index.qmd`, projects in `projects/index.qmd`, resume at `kural_resume.pdf`)

**Working directory:** `/Volumes/workplace/projects/portfolio/prime-portfolio/`

**Git author identity:** Use `pranavkural042@gmail.com` for all commits. Set with `-c user.email=pranavkural042@gmail.com -c user.name="Pranav Kural"` on each `git commit`, OR run once at the start: `git config user.email pranavkural042@gmail.com && git config user.name "Pranav Kural"`. The latter is simpler — do it in Task 1.

---

## File Structure

Files this plan will create. Each task lists exact paths.

```
prime-portfolio/
├── package.json                Next.js 16 + deps
├── tsconfig.json               strict, noUncheckedIndexedAccess
├── next.config.mjs             MDX integration, redirects fallback
├── postcss.config.mjs          Tailwind v4 plugin
├── eslint.config.mjs           Next + custom rules
├── playwright.config.ts        smoke test config
├── vercel.ts                   Vercel project config
├── middleware.ts               /blog → /writing redirect
├── .gitignore
├── .env.local.example
│
├── app/
│   ├── layout.tsx              root layout: fonts, theme, analytics, skip-link
│   ├── globals.css             Tailwind v4 @theme + base styles
│   ├── page.tsx                /
│   ├── about/page.tsx
│   ├── projects/page.tsx
│   ├── projects/[slug]/page.tsx
│   ├── writing/page.tsx
│   ├── writing/[slug]/page.tsx
│   ├── writing/tags/[tag]/page.tsx
│   ├── reading/page.tsx
│   ├── rss.xml/route.ts
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── not-found.tsx
│   └── og/route.tsx
│
├── components/
│   ├── Nav.tsx
│   ├── Footer.tsx
│   ├── RailLayout.tsx
│   ├── MetaRow.tsx
│   ├── TagPill.tsx
│   ├── ProjectCard.tsx
│   ├── PostCard.tsx
│   ├── ThemeToggle.tsx
│   ├── ThemeScript.tsx
│   ├── Toc.tsx
│   └── Mdx.tsx
│
├── content/
│   ├── site.ts
│   ├── bio.ts
│   ├── experience.ts
│   ├── oss.ts
│   ├── reading.ts
│   ├── projects/
│   │   ├── index.ts
│   │   ├── transac-ai.ts
│   │   ├── plamatio.ts
│   │   ├── qvikchat.ts
│   │   ├── intento.ts
│   │   ├── sustentia.ts
│   │   ├── ai-student-advisor.ts
│   │   ├── mealer.ts
│   │   ├── fitspirit.ts
│   │   ├── ai-skejool.ts
│   │   ├── helkidgro.ts
│   │   └── ransac-golang.ts
│   ├── blog/                   .mdx posts (created by migration script)
│   └── case-studies/
│       ├── transac-ai.mdx
│       └── plamatio.mdx
│
├── lib/
│   ├── types.ts                shared types
│   ├── mdx.ts                  read posts, parse frontmatter
│   ├── case-studies.ts         read case-study MDX
│   ├── reading-time.ts         wrapper with consistent format
│   ├── og.ts                   helpers for OG URLs
│   └── url.ts                  absolute URL builder
│
├── public/
│   ├── kural-resume.pdf        copied from old site
│   ├── blog/[slug]/...         migrated images
│   ├── og/...                  any static OG fallbacks
│   └── favicon.ico
│
├── scripts/
│   └── migrate-quarto.ts       one-shot Quarto → MDX migrator
│
├── tests/
│   └── smoke.spec.ts           Playwright
│
└── docs/superpowers/
    ├── specs/2026-06-05-prime-portfolio-design.md   (already exists)
    └── plans/2026-06-05-prime-portfolio.md          (this file)
```

---

## Conventions Used Throughout

**Verifying TypeScript / ESLint after each task:**

```bash
npm run typecheck && npm run lint
```

These should always pass before committing. If a task's "verify" step doesn't say otherwise, run these.

**Running the dev server to spot-check** (background):

```bash
npm run dev
# then open http://localhost:3000
```

**Commit message style:** Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `style:`, `refactor:`, `test:`).

**Do not modify** the reference data sources. Read only.

**TDD note:** This is a UI-heavy site with one Playwright smoke test (per spec §13). For most tasks the "test" is a manual verification step (typecheck + lint + visual check). The Playwright test arrives in Task 26. This is intentional — unit-testing JSX layout components is low value for this scope.

---

## Task 1: Bootstrap Next.js 16 project

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.mjs`
- Create: `postcss.config.mjs`
- Create: `eslint.config.mjs`
- Create: `.gitignore`
- Create: `.env.local.example`
- Create: `next-env.d.ts` (Next.js will own this)
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/globals.css`

- [ ] **Step 1: Verify working directory and existing state**

```bash
pwd
# expected: /Volumes/workplace/projects/portfolio/prime-portfolio
ls
# expected: .claude  docs (and possibly .git already exists from spec commit)
```

- [ ] **Step 2: Set git author identity for the repo**

```bash
git config user.email pranavkural042@gmail.com
git config user.name "Pranav Kural"
```

- [ ] **Step 3: Create `.gitignore`**

```gitignore
# deps
node_modules
.pnp
.pnp.js

# next
.next
out

# production
build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env
.env*.local
.env.development
.env.production

# typescript
*.tsbuildinfo
next-env.d.ts

# playwright
test-results
playwright-report
playwright/.cache

# vercel
.vercel
```

- [ ] **Step 4: Create `.env.local.example`**

```
# No required env vars for now. Vercel Analytics works without configuration.
# NEXT_PUBLIC_SITE_URL is optional; defaults to https://pkural.ca in lib/url.ts.
NEXT_PUBLIC_SITE_URL=https://pkural.ca
```

- [ ] **Step 5: Create `package.json`**

```json
{
  "name": "prime-portfolio",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit",
    "migrate": "tsx scripts/migrate-quarto.ts",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "next": "^16.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "@next/mdx": "^16.0.0",
    "@mdx-js/loader": "^3.0.1",
    "@mdx-js/react": "^3.0.1",
    "@types/mdx": "^2.0.13",
    "gray-matter": "^4.0.3",
    "reading-time": "^1.5.0",
    "rehype-pretty-code": "^0.14.0",
    "rehype-slug": "^6.0.0",
    "rehype-autolink-headings": "^7.1.0",
    "remark-gfm": "^4.0.0",
    "shiki": "^1.24.0",
    "feed": "^4.2.2",
    "next-themes": "^0.4.4",
    "@vercel/analytics": "^1.4.1",
    "@vercel/og": "^0.6.4",
    "geist": "^1.3.1"
  },
  "devDependencies": {
    "@types/node": "^22.10.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "typescript": "^5.7.0",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/postcss": "^4.0.0",
    "postcss": "^8.4.49",
    "eslint": "^9.0.0",
    "eslint-config-next": "^16.0.0",
    "tsx": "^4.19.0",
    "@playwright/test": "^1.49.0"
  }
}
```

- [ ] **Step 6: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts"
  ],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 7: Create `next.config.mjs`**

```js
import createMDX from '@next/mdx';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypePrettyCode from 'rehype-pretty-code';

const prettyCodeOptions = {
  theme: { light: 'vitesse-light', dark: 'vitesse-dark' },
  keepBackground: false,
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypeAutolinkHeadings, { behavior: 'wrap' }],
      [rehypePrettyCode, prettyCodeOptions],
    ],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
  experimental: {
    mdxRs: false, // we use remark/rehype plugins which require JS pipeline
  },
};

export default withMDX(nextConfig);
```

- [ ] **Step 8: Create `postcss.config.mjs`**

```js
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};
```

- [ ] **Step 9: Create `eslint.config.mjs`**

```js
import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

export default [
  ...compat.config({
    extends: ['next/core-web-vitals', 'next/typescript'],
    rules: {
      '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
    },
  }),
];
```

- [ ] **Step 10: Create `app/globals.css`** (placeholder; expanded in Task 4)

```css
@import 'tailwindcss';

@theme {
  --font-sans: var(--font-geist-sans), system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, monospace;
}

:root {
  --bg: #fafafa;
  --surface: #ffffff;
  --fg: #0a0a0a;
  --fg-muted: #525252;
  --fg-subtle: #737373;
  --border: #e5e5e5;
}

html { color-scheme: light dark; }
html, body { background: var(--bg); color: var(--fg); }
```

- [ ] **Step 11: Create minimal `app/layout.tsx`** (will expand in Task 4)

```tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pranav Kural',
  description: 'Software engineer at AWS. Distributed systems, GenAI tooling, full-stack apps.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 12: Create minimal `app/page.tsx`**

```tsx
export default function Home() {
  return <main>prime-portfolio bootstrap OK</main>;
}
```

- [ ] **Step 13: Install dependencies**

```bash
npm install
```

Expected: success, may emit warnings about peer deps with React 19 — that's fine.

- [ ] **Step 14: Verify build and dev**

```bash
npm run typecheck
npm run lint
npm run build
```

Expected: all three succeed. `next build` should produce a working `/` route.

- [ ] **Step 15: Commit**

```bash
git add -A
git commit -m "feat: bootstrap Next.js 16 + Tailwind v4 + MDX scaffold"
```

---

## Task 2: Add fonts and theme bootstrap script

**Files:**
- Modify: `app/layout.tsx`
- Create: `components/ThemeScript.tsx`

**Why:** We need Geist Sans + Mono via `next/font` and the inline blocking script that sets `data-theme` before paint to avoid FOUC.

- [ ] **Step 1: Create `components/ThemeScript.tsx`**

```tsx
// Inline blocking script. Reads localStorage('theme') and prefers-color-scheme,
// sets data-theme on <html> before paint to avoid flash.
export function ThemeScript() {
  const code = `
    (function() {
      try {
        var stored = localStorage.getItem('theme');
        var system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        var theme = stored === 'light' || stored === 'dark' ? stored : system;
        document.documentElement.setAttribute('data-theme', theme);
      } catch (e) {}
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
```

- [ ] **Step 2: Update `app/layout.tsx` to load fonts and inject the script**

```tsx
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { ThemeScript } from '@/components/ThemeScript';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Pranav Kural', template: '%s · Pranav Kural' },
  description: 'Software engineer at AWS. Distributed systems, GenAI tooling, full-stack apps.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:border focus:border-[var(--fg)] focus:bg-[var(--surface)] focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Verify**

```bash
npm run typecheck
npm run lint
npm run build
```

Expected: all pass.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: load Geist fonts and add theme bootstrap script"
```

---

## Task 3: Wire Tailwind v4 design tokens

**Files:**
- Modify: `app/globals.css`

**Why:** Lock in the spec §5 visual system — color tokens (light + dark), prose width, link styles, focus styles, mono label utility.

- [ ] **Step 1: Replace `app/globals.css` with the full token sheet**

```css
@import 'tailwindcss';

@theme {
  --font-sans: var(--font-geist-sans), system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, monospace;

  /* Color tokens — exposed to Tailwind via [var()] */
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-fg: var(--fg);
  --color-fg-muted: var(--fg-muted);
  --color-fg-subtle: var(--fg-subtle);
  --color-border: var(--border);

  /* Layout */
  --container-prose: 38rem;
  --container-page: 72rem;
}

:root {
  --bg: #fafafa;
  --surface: #ffffff;
  --fg: #0a0a0a;
  --fg-muted: #525252;
  --fg-subtle: #737373;
  --border: #e5e5e5;
}

[data-theme='dark'] {
  --bg: #0a0a0a;
  --surface: #111111;
  --fg: #f5f5f5;
  --fg-muted: #a3a3a3;
  --fg-subtle: #737373;
  --border: #1f1f1f;
}

html {
  color-scheme: light dark;
}

html,
body {
  background: var(--bg);
  color: var(--fg);
}

/* Default link treatment: no underline; hover gets a thin underline */
a {
  color: inherit;
  text-decoration: none;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.25em;
}
a:hover {
  text-decoration: underline;
}

/* Focus-visible: 1px solid fg, offset 2px */
:focus-visible {
  outline: 1px solid var(--fg);
  outline-offset: 2px;
  border-radius: 2px;
}

/* Mono label utility — used for section labels, metadata, tags */
.label-mono {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  line-height: 1.4;
  color: var(--fg-subtle);
}

/* Display heading */
.h-display {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.05;
}

/* Selection */
::selection {
  background: var(--fg);
  color: var(--bg);
}

/* rehype-pretty-code: theme switching */
[data-theme='dark'] code[data-theme*='light'],
[data-theme='dark'] code[data-theme*='light'] span {
  display: none;
}
[data-theme='light'] code[data-theme*='dark'],
[data-theme='light'] code[data-theme*='dark'] span,
:root:not([data-theme='dark']) code[data-theme*='dark'],
:root:not([data-theme='dark']) code[data-theme*='dark'] span {
  display: none;
}
pre {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 1rem 1.25rem;
  overflow-x: auto;
  font-size: 0.875rem;
  line-height: 1.6;
}
pre code {
  font-family: var(--font-mono);
}
:not(pre) > code {
  font-family: var(--font-mono);
  font-size: 0.875em;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 3px;
  padding: 0.1em 0.35em;
}
```

- [ ] **Step 2: Sanity-check homepage renders with tokens**

Update `app/page.tsx` temporarily for visual confirmation (we'll replace it in Task 18 anyway):

```tsx
export default function Home() {
  return (
    <main className="mx-auto max-w-[var(--container-page)] px-6 py-16 lg:px-8">
      <h1 className="h-display">Pranav Kural</h1>
      <p className="mt-3 text-base leading-7 text-[var(--fg-muted)]">
        Software engineer at AWS. Distributed systems, GenAI tooling, full-stack apps.
      </p>
      <p className="label-mono mt-8">CURRENTLY — AWS S3 METADATA · VANCOUVER</p>
    </main>
  );
}
```

- [ ] **Step 3: Run dev and visually confirm**

```bash
npm run dev
```

Open http://localhost:3000. Expected:
- Geist Sans visible.
- Display heading large, tight tracking.
- Body color is near-black on near-white background.
- Mono label is small, uppercase, wide-tracked, in muted gray.

Toggle OS dark mode → page should swap on next reload (we don't have the toggle yet; this verifies the script works).

Stop dev (`Ctrl-C`) before committing.

- [ ] **Step 4: Verify**

```bash
npm run typecheck
npm run lint
npm run build
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: wire Tailwind v4 design tokens and base styles"
```

---

## Task 4: Define shared types

**Files:**
- Create: `lib/types.ts`

**Why:** Centralize the types from spec §4.3 so content modules can import them without circular references.

- [ ] **Step 1: Create `lib/types.ts`**

```ts
export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
  npm?: string;
  links?: { label: string; href: string }[];
  featured?: boolean;
  status: 'highlighted' | 'past';
  period?: string;
  caseStudy?: boolean;
};

export type OssContribution = {
  name: string;
  href: string;
  description: string;
};

export type Paper = {
  title: string;
  href: string;
  note?: string;
};

export type ReadingGroup = {
  topic: string;
  papers: Paper[];
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  href?: string;
  summary?: string;
};

export type Education = {
  school: string;
  degree: string;
  period: string;
};

export type PostFrontmatter = {
  title: string;
  date: string; // YYYY-MM-DD
  summary?: string;
  tags?: string[];
  draft?: boolean;
};

export type PostMeta = PostFrontmatter & {
  slug: string;
  readingTime: string; // e.g. "5 min read"
};

export type Social = {
  label: 'GitHub' | 'LinkedIn' | 'Email';
  href: string;
};
```

- [ ] **Step 2: Verify**

```bash
npm run typecheck
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: define shared content types"
```

---

## Task 5: Site-wide constants and bio

**Files:**
- Create: `content/site.ts`
- Create: `content/bio.ts`
- Create: `content/experience.ts`

**Why:** Pull canonical data from `portfoliopk` (already on disk at `/Volumes/workplace/projects/portfoliopk/lib/`). We are *transcribing* and tightening tone, not auto-importing.

- [ ] **Step 1: Create `content/site.ts`**

```ts
import type { Social } from '@/lib/types';

export const site = {
  name: 'Pranav Kural',
  title: 'Software Engineer',
  description:
    'Software engineer at AWS. Distributed systems, GenAI tooling, full-stack apps.',
  url: 'https://pkural.ca',
  email: 'hello@pkural.ca',
  location: 'Vancouver, BC',
  github: 'https://github.com/pranav-kural',
  linkedin: 'https://www.linkedin.com/in/pranavkural/',
  // Used by /writing/[slug] "Edit on GitHub" link
  repoUrl: 'https://github.com/pranav-kural/prime-portfolio',
} as const;

export const socials: Social[] = [
  { label: 'GitHub', href: site.github },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Email', href: `mailto:${site.email}` },
];
```

- [ ] **Step 2: Create `content/bio.ts`**

```ts
import type { Education } from '@/lib/types';

export const intro =
  "I'm a software engineer at AWS on the S3 Metadata team, focused on distributed systems. Outside of work, I build full-stack apps and open-source GenAI tooling.";

export const now =
  'Building distributed metadata systems on the AWS S3 Metadata team. Off-hours: LLM-powered intent recognition, real-time insight pipelines, and the occasional essay.';

export const background = [
  "I studied Computer Science at the University of Ottawa and earlier completed a Computer Programming diploma at Georgian College. Before AWS I spent a few years at BMO running incident coordination across the bank's mainframe and transaction-processing stack.",
  "I'm a generalist by temperament — happiest when a problem cuts across services, languages, and layers. Lately that's looked like distributed metadata systems by day, and LLM tooling by night.",
];

export const education: Education[] = [
  {
    school: 'University of Ottawa',
    degree: 'Hons. BSc, Computer Science (Cum Laude)',
    period: '2021 — 2024',
  },
  {
    school: 'Georgian College',
    degree: 'Computer Programming, 4.0 CGPA',
    period: '2016 — 2018',
  },
];
```

- [ ] **Step 3: Create `content/experience.ts`**

```ts
import type { Experience } from '@/lib/types';

export const experience: Experience[] = [
  {
    company: 'Amazon (AWS)',
    role: 'Software Engineer, S3 Metadata',
    period: 'Jul 2025 — Present',
    location: 'Vancouver, BC',
    href: 'https://aws.amazon.com/s3/features/metadata/',
    summary: 'Distributed systems work on S3 Metadata.',
  },
  {
    company: 'BMO Financial Group',
    role: 'IT Operations Analyst',
    period: 'Jan 2018 — Aug 2021',
    location: 'Barrie, ON',
    summary:
      "Incident coordination for high-severity issues across the bank's mainframe (z/OS, COBOL, CICS, DB2, IBM MQ) and web tier (WebSphere, CA Introscope).",
  },
  {
    company: 'BMO Financial Group',
    role: 'IT Operations Analyst, Co-op',
    period: 'Sep 2017 — Dec 2017',
    location: 'Barrie, ON',
  },
  {
    company: 'Georgian College — CARI',
    role: 'Web Developer',
    period: 'Sep 2016 — Aug 2017',
    location: 'Barrie, ON',
    summary:
      'Built and shipped client web projects across the .NET, Node.js, and Angular stacks.',
  },
];
```

- [ ] **Step 4: Verify**

```bash
npm run typecheck
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add site, bio, and experience content"
```

---

## Task 6: Project content modules

**Files:**
- Create: `content/projects/transac-ai.ts`
- Create: `content/projects/plamatio.ts`
- Create: `content/projects/qvikchat.ts`
- Create: `content/projects/intento.ts`
- Create: `content/projects/sustentia.ts`
- Create: `content/projects/ai-student-advisor.ts`
- Create: `content/projects/mealer.ts`
- Create: `content/projects/fitspirit.ts`
- Create: `content/projects/ai-skejool.ts`
- Create: `content/projects/helkidgro.ts`
- Create: `content/projects/ransac-golang.ts`
- Create: `content/projects/index.ts`

**Why:** One file per project. Two get `caseStudy: true`. Drawing data from the old `pkuralca-main/projects/index.qmd`, condensed into the new schema and tightened.

- [ ] **Step 1: Create `content/projects/transac-ai.ts`**

```ts
import type { Project } from '@/lib/types';

export const transacAi: Project = {
  slug: 'transac-ai',
  name: 'Transac AI',
  tagline:
    'Multi-cloud Kubernetes microservices that turn transactional data into real-time, natural-language insights using LLMs.',
  description:
    'A distributed system across GKE and AWS Lambda that uses fine-tuned LLMs to generate compliance, risk, and fraud insights from streaming transactional data. gRPC + Connect RPC + Kafka + GraphQL across services in Python, Go, and TypeScript.',
  tags: ['Kubernetes', 'GenAI', 'gRPC', 'Kafka', 'GraphQL', 'Microservices'],
  href: 'https://transacai.pkural.ca',
  links: [
    { label: 'GitHub org', href: 'https://github.com/transac-ai' },
    { label: 'Demo', href: 'https://transacai.pkural.ca/demo/overview' },
  ],
  featured: true,
  status: 'highlighted',
  period: '2024 — Present',
  caseStudy: true,
};
```

- [ ] **Step 2: Create `content/projects/plamatio.ts`**

```ts
import type { Project } from '@/lib/types';

export const plamatio: Project = {
  slug: 'plamatio',
  name: 'Plamatio',
  tagline:
    'Production-quality e-commerce platform — Go/PostgreSQL backend, Next.js/Redux frontend, Kafka data streams.',
  description:
    'Scalable distributed backend (Go + PostgreSQL + Redis cache), TypeScript/Next.js/Redux frontend with Clerk auth and Stripe payments, and an Apache Kafka pipeline for real-time analytics and observability. Open-source.',
  tags: ['Go', 'PostgreSQL', 'Next.js', 'Kafka', 'CI/CD'],
  repo: 'pranav-kural/plamatio-backend',
  links: [
    { label: 'Site', href: 'https://plamatio.pkural.ca' },
    { label: 'Frontend', href: 'https://github.com/pranav-kural/plamatio-frontend' },
    { label: 'Backend', href: 'https://github.com/pranav-kural/plamatio-backend' },
  ],
  featured: true,
  status: 'highlighted',
  period: '2024',
  caseStudy: true,
};
```

- [ ] **Step 3: Create `content/projects/qvikchat.ts`**

```ts
import type { Project } from '@/lib/types';

export const qvikchat: Project = {
  slug: 'qvikchat',
  name: 'QvikChat',
  tagline:
    'Open-source framework for building secure, reliable, RAG-capable chat services on Node.js.',
  description:
    'Built on Firebase Genkit and LangChain. Built-in chat history, response caching, query expansion, endpoint auth, and Retrieval-Augmented Generation. CI/CD-published to NPM as `@oconva/qvikchat`.',
  tags: ['TypeScript', 'Conversational AI', 'RAG', 'Open source'],
  repo: 'oconva/qvikchat',
  npm: '@oconva/qvikchat',
  href: 'https://qvikchat.pkural.ca',
  featured: true,
  status: 'highlighted',
  period: '2024',
};
```

- [ ] **Step 4: Create `content/projects/intento.ts`**

```ts
import type { Project } from '@/lib/types';

export const intento: Project = {
  slug: 'intento',
  name: 'Intento',
  tagline:
    'Open-source framework for building intent-recognition services powered by LLMs.',
  description:
    'Built on QvikChat. Provides architecture and data strategy for low-latency intent recognition without training supervised NLU models. Cloud Firestore-backed; published to NPM as `@oconva/intento`.',
  tags: ['TypeScript', 'LLM', 'Open source'],
  repo: 'oconva/intento',
  npm: '@oconva/intento',
  href: 'https://intento.pkural.ca',
  status: 'highlighted',
  period: '2024',
};
```

- [ ] **Step 5: Create `content/projects/sustentia.ts`**

```ts
import type { Project } from '@/lib/types';

export const sustentia: Project = {
  slug: 'sustentia',
  name: 'Sustentia',
  tagline:
    'Sustainability-oriented, AI-powered inventory app for households and businesses.',
  description:
    'Cross-platform app with expiration/consumption tracking, RAG-powered AI assistant, voice command integration, and personalized waste-reduction insights. Built around UN Sustainable Development Goals 2, 9, 12, and 13.',
  tags: ['Cross-platform', 'GenAI', 'RAG', 'Predictive Analytics'],
  status: 'highlighted',
  period: '2024',
};
```

- [ ] **Step 6: Create `content/projects/ai-student-advisor.ts`**

```ts
import type { Project } from '@/lib/types';

export const aiStudentAdvisor: Project = {
  slug: 'ai-student-advisor',
  name: 'AI Student Advisor',
  tagline:
    'RAG-based conversational AI for academic queries, course selection, and career guidance.',
  description:
    'University of Ottawa capstone. Architected the full AI component: ingestion from public university sources, embedding generation, vector storage (Pinecone, Mongo), and a custom LangChain executor pipeline with multi-model support (GPT-4, PaLM 2, Llama 2 Chat).',
  tags: ['RAG', 'LangChain', 'OpenAI', 'Pinecone', 'Capstone'],
  repo: 'AI-Student-Advisor',
  links: [{ label: 'Repos', href: 'https://github.com/orgs/AI-Student-Advisor/repositories' }],
  status: 'highlighted',
  period: '2024',
};
```

- [ ] **Step 7: Create `content/projects/mealer.ts`**

```ts
import type { Project } from '@/lib/types';

export const mealer: Project = {
  slug: 'mealer',
  name: 'Mealer App',
  tagline: 'Android-native food ordering app with real-time order tracking.',
  description:
    "University of Ottawa software-engineering project. Built around a custom Dispatcher-Action-Handler state pattern that decoupled the data layer from Firebase, plus Firestore-driven real-time updates between clients and chefs.",
  tags: ['Android', 'Java', 'Firebase', 'Design Patterns'],
  repo: 'pranav-kural/mealer-app',
  status: 'past',
  period: '2022',
};
```

- [ ] **Step 8: Create `content/projects/fitspirit.ts`**

```ts
import type { Project } from '@/lib/types';

export const fitspirit: Project = {
  slug: 'fitspirit',
  name: 'FitSpirit Community App',
  tagline:
    'Social-networking + event-management app for FitSpirit, a Montreal-based teen-girls non-profit.',
  description:
    'Won first place in its segment at the Morgan Stanley Code-To-Give 2021 Hackathon. ReactJS frontend, ExpressJS backend; my responsibilities were authentication and frontend UI.',
  tags: ['React', 'Express', 'Node.js', 'Hackathon'],
  repo: 'Fillactive-CodeToGive-MTL/Fillactive-Community-App',
  status: 'past',
  period: '2021',
};
```

- [ ] **Step 9: Create `content/projects/ai-skejool.ts`**

```ts
import type { Project } from '@/lib/types';

export const aiSkejool: Project = {
  slug: 'ai-skejool',
  name: 'AI Skejool',
  tagline: 'Vertex AI-powered CLI personal assistant that builds productive schedules from natural-language input.',
  description:
    'Python + Google Vertex AI. Parses goals in natural language and generates day plans via state-of-the-art text generation models.',
  tags: ['Python', 'Vertex AI', 'GenAI', 'CLI'],
  repo: 'pranav-kural/ai-skejool',
  status: 'past',
  period: '2023',
};
```

- [ ] **Step 10: Create `content/projects/helkidgro.ts`**

```ts
import type { Project } from '@/lib/types';

export const helkidgro: Project = {
  slug: 'helkidgro',
  name: 'Helkidgro',
  tagline: 'Browse artwork created by kids, listed by non-profits supporting underprivileged communities.',
  description:
    'A platform that connects buyers with non-profits selling kids\' art. React + Bootstrap.',
  tags: ['React', 'Bootstrap', 'Web Design'],
  repo: 'pranav-kural/helkidgro',
  href: 'https://helkidgro.netlify.app/',
  status: 'past',
  period: '2020',
};
```

- [ ] **Step 11: Create `content/projects/ransac-golang.ts`**

```ts
import type { Project } from '@/lib/types';

export const ransacGolang: Project = {
  slug: 'ransac-golang',
  name: 'RANSAC Golang',
  tagline: 'Concurrent RANSAC implementation for dominant-plane detection in 3D point clouds.',
  description:
    'A Go pipeline that runs RANSAC iterations concurrently to find dominant planes in a point cloud. Exercise in Go concurrency primitives.',
  tags: ['Go', 'Concurrency', 'Algorithms'],
  repo: 'pranav-kural/ransac-golang',
  status: 'past',
  period: '2022',
};
```

- [ ] **Step 12: Create `content/projects/index.ts`**

```ts
import type { Project } from '@/lib/types';
import { transacAi } from './transac-ai';
import { plamatio } from './plamatio';
import { qvikchat } from './qvikchat';
import { intento } from './intento';
import { sustentia } from './sustentia';
import { aiStudentAdvisor } from './ai-student-advisor';
import { mealer } from './mealer';
import { fitspirit } from './fitspirit';
import { aiSkejool } from './ai-skejool';
import { helkidgro } from './helkidgro';
import { ransacGolang } from './ransac-golang';

export const allProjects: Project[] = [
  transacAi,
  plamatio,
  qvikchat,
  intento,
  sustentia,
  aiStudentAdvisor,
  mealer,
  fitspirit,
  aiSkejool,
  helkidgro,
  ransacGolang,
];

export function highlightedProjects(): Project[] {
  return allProjects.filter((p) => p.status === 'highlighted');
}

export function pastProjects(): Project[] {
  return allProjects.filter((p) => p.status === 'past');
}

export function featuredProjects(): Project[] {
  return allProjects.filter((p) => p.featured);
}

export function projectBySlug(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}
```

- [ ] **Step 13: Verify**

```bash
npm run typecheck
npm run lint
```

- [ ] **Step 14: Commit**

```bash
git add -A
git commit -m "feat: add project content modules"
```

---

## Task 7: OSS contributions and reading list

**Files:**
- Create: `content/oss.ts`
- Create: `content/reading.ts`

**Why:** Spec §4.2. Reading list is taken verbatim from `pkuralca-main/research/index.qmd`.

- [ ] **Step 1: Create `content/oss.ts`**

```ts
import type { OssContribution } from '@/lib/types';

export const ossContributions: OssContribution[] = [
  {
    name: 'LangChain',
    href: 'https://github.com/langchain-ai/langchainjs',
    description:
      'Framework for LLM-powered applications. Documentation contributions.',
  },
  {
    name: 'Protocol Buffers',
    href: 'https://github.com/protocolbuffers/protocolbuffers.github.io',
    description: "Google's language-neutral data-serialization format. Documentation updates.",
  },
  {
    name: 'VS Code Arrow Function Snippets',
    href: 'https://github.com/deinsoftware/vscode-arrow-snippets',
    description: 'JS/TS snippet extension. Added support for async arrow function snippets.',
  },
];
```

- [ ] **Step 2: Create `content/reading.ts`**

```ts
import type { ReadingGroup } from '@/lib/types';

export const readingList: ReadingGroup[] = [
  {
    topic: 'General',
    papers: [
      {
        title: 'The class imbalance problem in deep learning',
        href: 'https://link.springer.com/article/10.1007/s10994-022-06268-8',
      },
      {
        title: 'Training LLMs to follow instructions',
        href: 'https://arxiv.org/pdf/2203.02155.pdf',
      },
      {
        title: 'ImageBind: One Embedding Space To Bind Them All',
        href: 'https://arxiv.org/abs/2305.05665',
      },
      {
        title: 'Flow Matching for Generative Modeling',
        href: 'https://arxiv.org/abs/2210.02747',
      },
      {
        title: 'Reflective Artificial Intelligence',
        href: 'https://arxiv.org/abs/2301.10823',
      },
    ],
  },
  {
    topic: 'Privacy & Security',
    papers: [
      {
        title:
          'Making ML models differentially private: Best practices and open challenges',
        href: 'https://ai.googleblog.com/2023/05/making-ml-models-differentially-private.html',
      },
      {
        title: 'Adversarial Attacks and Defences Competition',
        href: 'https://link.springer.com/chapter/10.1007/978-3-319-94042-7_11',
      },
      {
        title:
          'DTEXNet: AI-Based Combination Scheme for DDoS Attacks Detection',
        href: 'https://assets.pubpub.org/oo3hpbg9/51653597416176.pdf',
      },
      {
        title: 'Intrusion Detection Using Ensemble Models',
        href: 'https://link.springer.com/chapter/10.1007/978-3-031-23633-4_11',
      },
      {
        title:
          'An automated framework for the extraction of semantic legal metadata from legal texts',
        href: 'https://link.springer.com/article/10.1007/s10664-020-09933-5',
      },
    ],
  },
  {
    topic: 'NLP',
    papers: [
      {
        title: 'Natural Language Understanding in a Semantic Web Context',
        href: 'https://link.springer.com/book/10.1007/978-3-319-41337-2',
      },
    ],
  },
  {
    topic: 'Other',
    papers: [
      {
        title: 'Detecting Depression from Voice',
        href: 'https://link.springer.com/chapter/10.1007/978-3-030-18305-9_47',
      },
      {
        title: 'WikiDoMiner: wikipedia domain-specific miner',
        href: 'https://dl.acm.org/doi/abs/10.1145/3540250.3558916',
      },
      {
        title:
          'User2Vec: Representation for Social Networks for Stock Market Prediction',
        href: 'https://www.mdpi.com/2227-7390/11/13/2950',
      },
      {
        title:
          'Likelihood Prediction of Diabetes at Early Stage Using Data Mining',
        href: 'https://link.springer.com/chapter/10.1007/978-981-13-8798-2_12',
      },
      {
        title: 'Digital Twins: The Convergence of Multimedia Technologies',
        href: 'https://ieeexplore.ieee.org/document/8424832',
      },
    ],
  },
];
```

- [ ] **Step 3: Verify**

```bash
npm run typecheck
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add OSS contributions and reading list"
```

---

## Task 8: URL helper and reading-time wrapper

**Files:**
- Create: `lib/url.ts`
- Create: `lib/reading-time.ts`

**Why:** Centralize the absolute-URL builder (used by RSS, OG, sitemap) and a one-line wrapper around `reading-time` so we get consistent strings.

- [ ] **Step 1: Create `lib/url.ts`**

```ts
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
```

- [ ] **Step 2: Create `lib/reading-time.ts`**

```ts
import readingTimeLib from 'reading-time';

export function formatReadingTime(text: string): string {
  const stats = readingTimeLib(text);
  const minutes = Math.max(1, Math.round(stats.minutes));
  return `${minutes} min read`;
}
```

- [ ] **Step 3: Verify**

```bash
npm run typecheck
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add url + reading-time helpers"
```

---

## Task 9: MDX post loader

**Files:**
- Create: `lib/mdx.ts`

**Why:** Filesystem reader that walks `content/blog/`, parses frontmatter, computes reading time, hides drafts in production. Used by every blog page, RSS, and sitemap.

- [ ] **Step 1: Create `lib/mdx.ts`**

```ts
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
```

- [ ] **Step 2: Create an empty `content/blog/` so the loader doesn't blow up in early tasks**

```bash
mkdir -p content/blog
touch content/blog/.gitkeep
```

- [ ] **Step 3: Verify**

```bash
npm run typecheck
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add MDX post loader"
```

---

## Task 10: Tag slugify + helpers

**Files:**
- Create: `lib/tags.ts`

**Why:** Tags need consistent slugification for `/writing/tags/[tag]` URLs (`Distributed Systems` → `distributed-systems`). Centralize so the route, the link generator, and the filter logic all agree.

- [ ] **Step 1: Create `lib/tags.ts`**

```ts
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
```

- [ ] **Step 2: Verify**

```bash
npm run typecheck
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: tag slugify helpers"
```

---

## Task 11: Layout primitives — `RailLayout` and `MetaRow`

**Files:**
- Create: `components/RailLayout.tsx`
- Create: `components/MetaRow.tsx`

**Why:** Spec §5.3 — these are used on almost every page. Build them once and reuse.

- [ ] **Step 1: Create `components/RailLayout.tsx`**

```tsx
import type { ReactNode } from 'react';

type Section = {
  id: string;
  label: string;
  children: ReactNode;
};

export function RailLayout({ sections }: { sections: Section[] }) {
  return (
    <div className="space-y-16 lg:space-y-20">
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="grid gap-4 lg:grid-cols-[10rem_1fr] lg:gap-12 scroll-mt-20"
        >
          <h2 className="label-mono lg:sticky lg:top-20 lg:self-start">{section.label}</h2>
          <div className="min-w-0">{section.children}</div>
        </section>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Create `components/MetaRow.tsx`**

```tsx
import type { ReactNode } from 'react';

export function MetaRow({
  primary,
  meta,
  children,
}: {
  primary: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="grid gap-1 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
      <div className="min-w-0 font-medium">{primary}</div>
      {meta ? (
        <div className="font-mono text-xs text-[var(--fg-subtle)] whitespace-nowrap">
          {meta}
        </div>
      ) : null}
      {children ? (
        <div className="sm:col-span-2 text-sm leading-relaxed text-[var(--fg-muted)]">
          {children}
        </div>
      ) : null}
    </div>
  );
}
```

- [ ] **Step 3: Verify**

```bash
npm run typecheck
npm run lint
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add RailLayout and MetaRow primitives"
```

---

## Task 12: TagPill component

**Files:**
- Create: `components/TagPill.tsx`

**Why:** Used on projects, posts, and case studies. Per spec §11 — render as `<a>` only when linkable.

- [ ] **Step 1: Create `components/TagPill.tsx`**

```tsx
import Link from 'next/link';
import { tagSlug } from '@/lib/tags';

type Variant = 'project' | 'post' | 'static';

const baseClass =
  'inline-block font-mono text-[10px] uppercase tracking-wider border border-[var(--border)] rounded px-1.5 py-0.5 text-[var(--fg-subtle)]';
const linkClass = `${baseClass} hover:text-[var(--fg)] hover:border-[var(--fg)] transition-colors`;

export function TagPill({ tag, variant = 'static' }: { tag: string; variant?: Variant }) {
  if (variant === 'static') {
    return <span className={baseClass}>{tag}</span>;
  }
  if (variant === 'post') {
    return (
      <Link href={`/writing/tags/${tagSlug(tag)}`} className={linkClass}>
        {tag}
      </Link>
    );
  }
  // 'project' — projects filter on the same page via ?tag=
  return (
    <Link href={`/projects?tag=${encodeURIComponent(tagSlug(tag))}`} className={linkClass}>
      {tag}
    </Link>
  );
}
```

- [ ] **Step 2: Verify**

```bash
npm run typecheck
npm run lint
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add TagPill component"
```

---

## Task 13: Project and Post cards

**Files:**
- Create: `components/ProjectCard.tsx`
- Create: `components/PostCard.tsx`

**Why:** Re-used on `/projects`, `/writing`, and the homepage. Encapsulate the row template once.

- [ ] **Step 1: Create `components/ProjectCard.tsx`**

```tsx
import Link from 'next/link';
import type { Project } from '@/lib/types';
import { MetaRow } from './MetaRow';
import { TagPill } from './TagPill';

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-mono text-xs text-[var(--fg-subtle)] hover:text-[var(--fg)]"
    >
      {children}
    </a>
  );
}

export function ProjectCard({ project, index }: { project: Project; index?: number }) {
  const title = project.caseStudy ? (
    <Link href={`/projects/${project.slug}`}>{project.name}</Link>
  ) : project.href ? (
    <a href={project.href} target="_blank" rel="noopener noreferrer">
      {project.name} ↗
    </a>
  ) : (
    project.name
  );

  return (
    <article className="border-t border-[var(--border)] pt-6">
      <MetaRow
        primary={
          <h3 className="text-lg">
            {typeof index === 'number' ? (
              <span className="font-mono text-[var(--fg-subtle)] text-sm mr-2">
                {String(index + 1).padStart(2, '0')}.
              </span>
            ) : null}
            {title}
          </h3>
        }
        meta={project.period}
      >
        <p>{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <TagPill key={tag} tag={tag} variant="project" />
          ))}
        </div>
        {(project.href || project.repo || project.npm || project.links) ? (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {project.href && !project.caseStudy ? (
              <ExternalLink href={project.href}>Site ↗</ExternalLink>
            ) : null}
            {project.repo ? (
              <ExternalLink href={`https://github.com/${project.repo}`}>Repo ↗</ExternalLink>
            ) : null}
            {project.npm ? (
              <ExternalLink href={`https://www.npmjs.com/package/${project.npm}`}>
                NPM ↗
              </ExternalLink>
            ) : null}
            {project.links?.map((l) => (
              <ExternalLink key={l.href} href={l.href}>
                {l.label} ↗
              </ExternalLink>
            ))}
          </div>
        ) : null}
      </MetaRow>
    </article>
  );
}
```

- [ ] **Step 2: Create `components/PostCard.tsx`**

```tsx
import Link from 'next/link';
import type { PostMeta } from '@/lib/types';
import { MetaRow } from './MetaRow';
import { TagPill } from './TagPill';

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="border-t border-[var(--border)] pt-6">
      <MetaRow
        primary={
          <h3 className="text-lg">
            <Link href={`/writing/${post.slug}`}>{post.title}</Link>
          </h3>
        }
        meta={
          <span>
            {formatDate(post.date)} · {post.readingTime}
          </span>
        }
      >
        {post.summary ? <p>{post.summary}</p> : null}
        {post.tags?.length ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <TagPill key={tag} tag={tag} variant="post" />
            ))}
          </div>
        ) : null}
      </MetaRow>
    </article>
  );
}
```

- [ ] **Step 3: Verify**

```bash
npm run typecheck
npm run lint
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add ProjectCard and PostCard"
```

---

## Task 14: Theme toggle and Nav

**Files:**
- Create: `components/ThemeToggle.tsx`
- Create: `components/Nav.tsx`
- Create: `components/Footer.tsx`
- Modify: `app/layout.tsx`

**Why:** Spec §6.1, §11. Toggle is the only client component on most pages; works alongside the inline ThemeScript from Task 2.

- [ ] **Step 1: Create `components/ThemeToggle.tsx`**

```tsx
'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

function readTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const attr = document.documentElement.getAttribute('data-theme');
  return attr === 'dark' ? 'dark' : 'light';
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTheme(readTheme());
  }, []);

  function toggle() {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {}
    setTheme(next);
  }

  if (!mounted) {
    // Render a placeholder of equal width to avoid layout shift
    return (
      <span className="font-mono text-xs text-[var(--fg-subtle)] w-12 inline-block text-right">
        …
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={theme === 'dark'}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      className="font-mono text-xs uppercase tracking-wider text-[var(--fg-subtle)] hover:text-[var(--fg)] transition-colors"
    >
      {theme === 'light' ? 'dark' : 'light'}
    </button>
  );
}
```

- [ ] **Step 2: Create `components/Nav.tsx`**

```tsx
import Link from 'next/link';
import { site } from '@/content/site';
import { ThemeToggle } from './ThemeToggle';

const links = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/writing', label: 'Writing' },
  { href: '/reading', label: 'Reading' },
];

export function Nav() {
  return (
    <header className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-[var(--container-page)] px-6 lg:px-8 py-5 flex items-center justify-between gap-4">
        <Link href="/" className="font-medium tracking-tight">
          {site.name}
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-[var(--fg-muted)] hover:text-[var(--fg)]">
              {l.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
```

- [ ] **Step 3: Create `components/Footer.tsx`**

```tsx
import { site } from '@/content/site';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--border)] mt-24">
      <div className="mx-auto max-w-[var(--container-page)] px-6 lg:px-8 py-8 flex items-center justify-between font-mono text-xs text-[var(--fg-subtle)]">
        <span>© {year} {site.name}</span>
        <a href="/rss.xml" className="hover:text-[var(--fg)]">RSS</a>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Update `app/layout.tsx`** to include Nav, main wrapper, Footer, and Vercel Analytics

```tsx
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Analytics } from '@vercel/analytics/next';
import { ThemeScript } from '@/components/ThemeScript';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { site } from '@/content/site';
import { absoluteUrl } from '@/lib/url';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl('/')),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    type: 'website',
    siteName: site.name,
    url: site.url,
    title: site.name,
    description: site.description,
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:border focus:border-[var(--fg)] focus:bg-[var(--surface)] focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <Nav />
        <main
          id="main"
          className="flex-1 mx-auto w-full max-w-[var(--container-page)] px-6 lg:px-8 py-12 lg:py-16"
        >
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
```

- [ ] **Step 5: Verify**

```bash
npm run typecheck
npm run lint
npm run build
```

- [ ] **Step 6: Visually verify**

```bash
npm run dev
```

Open `http://localhost:3000`. Confirm: nav row at top, theme toggle works (click `dark` → page flips), footer line at bottom. No FOUC on reload. Stop dev (`Ctrl-C`).

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add Nav, Footer, and ThemeToggle"
```

---

## Task 15: MDX components map

**Files:**
- Create: `components/Mdx.tsx`
- Create: `mdx-components.tsx` (Next.js convention; root-level)

**Why:** Style headings, links, code, blockquotes consistently across blog posts and case studies. Spec §5 + §6.6.

- [ ] **Step 1: Create `components/Mdx.tsx`**

```tsx
import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

function isInternal(href: string): boolean {
  return href.startsWith('/') || href.startsWith('#');
}

function MdxLink({ href, children, ...rest }: ComponentProps<'a'>) {
  if (!href) return <a {...rest}>{children}</a>;
  if (isInternal(href)) {
    return (
      <Link href={href} className="underline underline-offset-[3px] decoration-[var(--border)] hover:decoration-[var(--fg)]">
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-[3px] decoration-[var(--border)] hover:decoration-[var(--fg)]"
      {...rest}
    >
      {children}
    </a>
  );
}

export const mdxComponents = {
  a: MdxLink,
  h2: (props: ComponentProps<'h2'>) => (
    <h2 className="mt-12 mb-4 text-2xl font-semibold tracking-tight" {...props} />
  ),
  h3: (props: ComponentProps<'h3'>) => (
    <h3 className="mt-8 mb-3 text-lg font-medium" {...props} />
  ),
  p: (props: ComponentProps<'p'>) => <p className="my-4 leading-7" {...props} />,
  ul: (props: ComponentProps<'ul'>) => (
    <ul className="my-4 list-disc pl-6 space-y-2 marker:text-[var(--fg-subtle)]" {...props} />
  ),
  ol: (props: ComponentProps<'ol'>) => (
    <ol className="my-4 list-decimal pl-6 space-y-2 marker:text-[var(--fg-subtle)]" {...props} />
  ),
  blockquote: (props: ComponentProps<'blockquote'>) => (
    <blockquote
      className="my-6 border-l-2 border-[var(--border)] pl-4 italic text-[var(--fg-muted)]"
      {...props}
    />
  ),
  hr: (props: ComponentProps<'hr'>) => (
    <hr className="my-12 border-[var(--border)]" {...props} />
  ),
  img: (props: ComponentProps<'img'>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="my-6 rounded border border-[var(--border)]" {...props} alt={props.alt ?? ''} />
  ),
  table: (props: ComponentProps<'table'>) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props: ComponentProps<'th'>) => (
    <th className="border-b border-[var(--border)] px-3 py-2 text-left font-medium" {...props} />
  ),
  td: (props: ComponentProps<'td'>) => (
    <td className="border-b border-[var(--border)] px-3 py-2 align-top" {...props} />
  ),
};

export type MdxComponents = typeof mdxComponents;

export function MdxBody({ children }: { children: ReactNode }) {
  return <div className="max-w-[var(--container-prose)]">{children}</div>;
}
```

- [ ] **Step 2: Create root-level `mdx-components.tsx`** (Next.js looks for this exact filename)

```tsx
import type { MDXComponents } from 'mdx/types';
import { mdxComponents } from '@/components/Mdx';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...components, ...mdxComponents };
}
```

- [ ] **Step 3: Verify**

```bash
npm run typecheck
npm run lint
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add MDX components map"
```

---

## Task 16: Quarto migration script

**Files:**
- Create: `scripts/migrate-quarto.ts`

**Why:** One-shot script to convert the 9 tech `.qmd` posts at `/Users/pkural/workplace/projects/pkuralca-main/blog/posts/*` into MDX under `content/blog/`, plus copy referenced images into `public/blog/<slug>/`.

- [ ] **Step 1: Create `scripts/migrate-quarto.ts`**

```ts
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const SOURCE = '/Users/pkural/workplace/projects/pkuralca-main/blog/posts';
const TARGET_DIR = path.join(process.cwd(), 'content', 'blog');
const PUBLIC_BLOG = path.join(process.cwd(), 'public', 'blog');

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
```

- [ ] **Step 2: Run the script**

```bash
npm run migrate
```

Expected output: lines like `Migrating bias-and-variance…  ✓ bias-and-variance.mdx (draft)`. The notebook post (`deep-learning-applied-to-textual-data`) prints "Skipping … notebook posts deferred". Some image-missing warnings are OK (we'll triage in Step 4).

- [ ] **Step 3: Inspect the output**

```bash
ls content/blog
ls public/blog
```

Expected: ~9 `.mdx` files in `content/blog/` (one per migrated slug). `public/blog/<slug>/` directories with copied images.

- [ ] **Step 4: Spot-check three posts**

```bash
head -20 content/blog/qvikchat-rag-chatbot.mdx
head -20 content/blog/plamatio-intro.mdx
head -20 content/blog/bias-and-variance.mdx
```

Expected for each: clean frontmatter (`title`, `date`, `summary`, `tags`, optional `draft`), no leftover Quarto YAML keys (no `pagetitle`, `description-meta`, etc.). If the body still has stray `<div>`/`<span>` wrappers, that's fine to leave for hand-cleanup later.

- [ ] **Step 5: Remove the placeholder `.gitkeep`**

```bash
rm -f content/blog/.gitkeep
```

- [ ] **Step 6: Verify the loader sees the posts**

Quick smoke check:

```bash
node -e "
const { getAllPosts } = require('./lib/mdx');
console.log(getAllPosts().map((p) => p.slug + ' :: ' + p.date));
" 2>&1 || echo 'Note: getAllPosts requires the next compiler; will verify via build/dev instead'
```

If the inline check errors (it likely will, because `lib/mdx.ts` is TS), skip — Tasks 17/19 will exercise the loader through the actual pages.

- [ ] **Step 7: Verify build**

```bash
npm run typecheck
npm run lint
```

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: migrate Quarto blog posts to MDX

Migrated 9 tech posts from pkuralca-main with normalized frontmatter
(subtitle→summary, categories→tags). Images copied to public/blog/<slug>/.
Notebook post (deep-learning-applied-to-textual-data) deferred.

This is a one-shot migration; the script lives at scripts/migrate-quarto.ts
for re-running if needed."
```

---

## Task 17: Resume PDF + favicon

**Files:**
- Create: `public/kural-resume.pdf`
- Create: `public/favicon.ico` (or copy existing)

**Why:** `/about` resume link, browser tab favicon.

- [ ] **Step 1: Copy the resume PDF**

```bash
cp /Users/pkural/workplace/projects/pkuralca-main/kural_resume.pdf public/kural-resume.pdf
ls -la public/kural-resume.pdf
```

Expected: file copied (~3MB).

- [ ] **Step 2: Copy a favicon**

The old site's logo lives at `/Users/pkural/workplace/projects/pkuralca-main/assets/images/logo_black.png`. We'll convert it implicitly by placing a 32×32 PNG at `app/icon.png` — Next.js auto-handles favicons that way.

```bash
cp /Users/pkural/workplace/projects/pkuralca-main/assets/images/logo_black.png app/icon.png
```

If you want a smaller version, that's optional — Next.js will serve the source as-is.

- [ ] **Step 3: Verify**

```bash
npm run build
```

Expected: build succeeds and emits `/icon.png` route.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore: add resume PDF and favicon"
```

---

## Task 18: Homepage `/`

**Files:**
- Modify: `app/page.tsx`

**Why:** Spec §6.1.

- [ ] **Step 1: Replace `app/page.tsx`** with the homepage layout

```tsx
import Link from 'next/link';
import { intro } from '@/content/bio';
import { socials } from '@/content/site';
import { featuredProjects } from '@/content/projects';
import { getAllPosts } from '@/lib/mdx';
import { ProjectCard } from '@/components/ProjectCard';
import { PostCard } from '@/components/PostCard';
import { site } from '@/content/site';

export default function Home() {
  const featured = featuredProjects();
  const recent = getAllPosts().slice(0, 3);

  return (
    <div className="space-y-20">
      <section>
        <h1 className="h-display">{site.name}</h1>
        <p className="mt-5 max-w-prose text-lg leading-relaxed text-[var(--fg-muted)]">
          {intro}
        </p>
        <p className="label-mono mt-8">
          CURRENTLY — AWS S3 METADATA · {site.location.toUpperCase()}
        </p>
      </section>

      <section className="space-y-6">
        <div className="flex items-baseline justify-between">
          <h2 className="label-mono text-[var(--fg)]">Selected work</h2>
          <Link href="/projects" className="font-mono text-xs text-[var(--fg-subtle)] hover:text-[var(--fg)]">
            All projects →
          </Link>
        </div>
        <div className="space-y-6">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      {recent.length > 0 ? (
        <section className="space-y-6">
          <div className="flex items-baseline justify-between">
            <h2 className="label-mono text-[var(--fg)]">Recent writing</h2>
            <Link href="/writing" className="font-mono text-xs text-[var(--fg-subtle)] hover:text-[var(--fg)]">
              All posts →
            </Link>
          </div>
          <div className="space-y-6">
            {recent.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      ) : null}

      <section>
        <h2 className="label-mono mb-4">Elsewhere</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.label === 'Email' ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="hover:text-[var(--fg-subtle)]"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
```

- [ ] **Step 2: Verify**

```bash
npm run typecheck
npm run lint
npm run build
```

- [ ] **Step 3: Visually verify**

```bash
npm run dev
```

Open `http://localhost:3000`. Check:
- Display heading + intro paragraph + CURRENTLY mono strip.
- Three featured projects (Transac AI, Plamatio, QvikChat) with `01.`, `02.`, `03.` prefixes.
- Three most recent posts (assuming migration succeeded). Click one — expect 404 because `/writing/[slug]` doesn't exist yet (Task 21). That's fine.
- "Elsewhere" row with GitHub/LinkedIn/Email.

Stop dev.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: homepage"
```

---

## Task 19: `/about`

**Files:**
- Create: `app/about/page.tsx`

**Why:** Spec §6.2.

- [ ] **Step 1: Create `app/about/page.tsx`**

```tsx
import type { Metadata } from 'next';
import { background, education, now } from '@/content/bio';
import { experience } from '@/content/experience';
import { socials } from '@/content/site';
import { RailLayout } from '@/components/RailLayout';
import { MetaRow } from '@/components/MetaRow';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Pranav Kural — software engineer at AWS.',
};

export default function AboutPage() {
  return (
    <RailLayout
      sections={[
        {
          id: 'now',
          label: 'Now',
          children: <p className="leading-7">{now}</p>,
        },
        {
          id: 'background',
          label: 'Background',
          children: (
            <div className="space-y-4 leading-7">
              {background.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          ),
        },
        {
          id: 'work',
          label: 'Work',
          children: (
            <ol className="space-y-8">
              {experience.map((e, i) => (
                <li key={i}>
                  <MetaRow
                    primary={
                      <span>
                        {e.role}
                        <span className="text-[var(--fg-subtle)]"> · </span>
                        {e.href ? (
                          <a href={e.href} target="_blank" rel="noopener noreferrer">
                            {e.company}
                          </a>
                        ) : (
                          e.company
                        )}
                      </span>
                    }
                    meta={
                      <span>
                        {e.period}
                        {e.location ? ` · ${e.location}` : ''}
                      </span>
                    }
                  >
                    {e.summary ? <p>{e.summary}</p> : null}
                  </MetaRow>
                </li>
              ))}
            </ol>
          ),
        },
        {
          id: 'education',
          label: 'Education',
          children: (
            <ol className="space-y-6">
              {education.map((e) => (
                <li key={e.school}>
                  <MetaRow
                    primary={
                      <span>
                        {e.school}
                        <span className="text-[var(--fg-subtle)]"> — </span>
                        {e.degree}
                      </span>
                    }
                    meta={e.period}
                  />
                </li>
              ))}
            </ol>
          ),
        },
        {
          id: 'resume',
          label: 'Resume',
          children: (
            <p>
              <a
                href="/kural-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-[3px] decoration-[var(--border)] hover:decoration-[var(--fg)]"
              >
                View resume ↗
              </a>
            </p>
          ),
        },
        {
          id: 'elsewhere',
          label: 'Elsewhere',
          children: (
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.label === 'Email' ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="hover:text-[var(--fg-subtle)]"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ),
        },
      ]}
    />
  );
}
```

- [ ] **Step 2: Verify**

```bash
npm run typecheck
npm run lint
npm run build
```

- [ ] **Step 3: Visually verify**

```bash
npm run dev
```

Open `/about`. Confirm rail-layout sections (Now, Background, Work, Education, Resume, Elsewhere). On desktop, scroll and watch the left rail label sticky-stay until the next section. Resume link opens the PDF in a new tab.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: /about page"
```

---

## Task 20: `/projects` and `/projects/[slug]`

**Files:**
- Create: `app/projects/page.tsx`
- Create: `app/projects/[slug]/page.tsx`
- Create: `lib/case-studies.ts`
- Create: `content/case-studies/transac-ai.mdx`
- Create: `content/case-studies/plamatio.mdx`

**Why:** Spec §6.3, §6.4.

- [ ] **Step 1: Create `lib/case-studies.ts`**

```ts
import 'server-only';
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(process.cwd(), 'content', 'case-studies');

export function caseStudyPath(slug: string): string {
  return path.join(DIR, `${slug}.mdx`);
}

export function caseStudyExists(slug: string): boolean {
  return fs.existsSync(caseStudyPath(slug));
}
```

- [ ] **Step 2: Create `content/case-studies/transac-ai.mdx`**

```mdx
---
title: Transac AI
---

## Problem

Transactional data — payments, transfers, settlements — produces vast streams of structured records. The patterns in those records (compliance flags, fraud signatures, risk anomalies) usually live behind a chain of dashboards, SQL, and human analysts. The interesting work is buried; the time-to-insight is hours, sometimes days.

I wanted to compress that loop. Could a fine-tuned LLM, given the right context per transaction, surface the same insights an analyst would — in real time, in natural language?

## Architecture

Multi-cloud microservices. Core services run on Google Kubernetes Engine; auxiliary services run on AWS Lambda + EventBridge. Confluent provides managed Kafka for event streams. Supabase backs real-time storage.

The hot path:

```
client → WMS (Go) → Kafka → PBS (Python) → LLM → GraphQL Insights API → Supabase
```

- **WMS** (Workload Manager Service, Go) — receives generation requests, validates, enqueues. Built in Go for sustained concurrency under burst load.
- **PBS** (Prompt Builder Service, Python) — pulls transaction context, applies prompt templates, calls LLMs. Python is the right home for the data-prep heavy work and integration with the broader Python ML ecosystem.
- **GraphQL servers** — TypeScript + Prisma. Stores the generated insights and the original requests; clients read both via a single GraphQL endpoint.

Internal RPCs use **gRPC**; externally accessible services use **Connect RPC** so non-gRPC clients can connect over plain HTTP. **Kafka** keeps insight generation non-blocking; the producer never waits on the LLM.

LLM response generation runs on top of [QvikChat](/projects/qvikchat) — same author, same project family.

## Key decisions

- **Polyglot, deliberately.** Go for concurrency-bound services, Python for data-shaping and ML, TypeScript for ORM-backed APIs. Each chosen because the language fits the job, not because of stack uniformity.
- **Kafka instead of synchronous calls** between WMS and PBS. The latency of an LLM call (sometimes seconds) makes a synchronous chain a bad idea — you'd cap throughput at the slowest model. Decoupling them lets the producer rate-limit independently.
- **Per-transaction prompt templates**, not a giant context window. Each insight type (compliance / risk / fraud) gets its own template; the prompt builder picks one based on transaction shape.

## What I'd do differently

- **More observability earlier.** I added structured tracing late in the project; on a system with this many hops, distributed tracing is a day-one requirement, not a polish item.
- **Pin LLM versions per insight type.** Prompt drift across model upgrades is real — ungoverned, an "innocuous" model swap can change the tone or shape of insights overnight.
- **Stricter input validation in WMS.** Coral-style explicit schemas, not just type checks at the language level.

[Live demo](https://transacai.pkural.ca/demo/overview) · [Documentation](https://transacai.pkural.ca) · [GitHub](https://github.com/transac-ai)
```

- [ ] **Step 3: Create `content/case-studies/plamatio.mdx`**

```mdx
---
title: Plamatio
---

## Problem

I wanted a case study in production-shaped e-commerce — not a tutorial-ish stack, not a thin frontend over Stripe, but the actual pieces of a real shop: a typed backend, a fast frontend with proper state management, real-time analytics, and the operational hooks (CI, observability, payments, auth) that you'd need before launching.

Plamatio is the result. It became a personal blueprint for "what does a serious e-commerce stack look like, end to end?"

## Architecture

```
Next.js + Redux frontend ─┐
                           ├─ REST → Go API ─ PostgreSQL
Clerk (auth) ─────────────┤                     │
Stripe (payments) ────────┘                     └─ Redis cache
                                                  │
                              Kafka events ───────┘
                                  │
                              Confluent → analytics consumers
```

- **Backend**: Go REST API on top of PostgreSQL. Redis cache in front of read-heavy endpoints with explicit invalidation on mutations.
- **Frontend**: Next.js + TypeScript + Redux + RTK Query. Static type checking front to back; RTK Query handles cache and side effects so component code stays declarative.
- **Auth and payments**: Clerk and Stripe — neither is the place to roll your own.
- **Streaming**: Apache Kafka via Confluent. Order events, cart events, and product views all go to topics that downstream analytics consume.

## Key decisions

- **Go on the backend, not Node.** I wanted a backend in a language that pushes me toward explicit error handling and clear concurrency. Go's standard library + `pgx` is a small, sharp-edged combo that scales well.
- **Redux + RTK Query, not React Query alone.** RTK Query gives a single source of truth for server cache *and* client state. For a shop with cart/inventory/auth all interacting, the colocation paid off.
- **Kafka over webhook-style fan-out.** Once you have one consumer (analytics), you'll have three. Doing the Kafka work upfront made adding consumers trivial.

## What I'd do differently

- **Start with feature flags.** I retrofit'd them later for A/B testing of pricing widgets. Easier to design in than to add.
- **Test the cache invalidation harder.** Caching is the second-hardest problem; my invalidation tests were lighter than they should have been.
- **Separate the read model.** Eventually you want a denormalized read model for category pages, not joins on the live product table.

[Live site](https://plamatio.pkural.ca) · [Frontend](https://github.com/pranav-kural/plamatio-frontend) · [Backend](https://github.com/pranav-kural/plamatio-backend) · [Intro post](/writing/plamatio-intro)
```

- [ ] **Step 4: Create `app/projects/page.tsx`**

```tsx
import type { Metadata } from 'next';
import { highlightedProjects, pastProjects } from '@/content/projects';
import { ossContributions } from '@/content/oss';
import { ProjectCard } from '@/components/ProjectCard';
import { RailLayout } from '@/components/RailLayout';
import { TagPill } from '@/components/TagPill';
import { tagSlug } from '@/lib/tags';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Highlighted, past, and open-source projects by Pranav Kural.',
};

type Search = { tag?: string };

function matchesTag(tags: string[], slug: string): boolean {
  return tags.some((t) => tagSlug(t) === slug);
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const { tag } = await searchParams;
  const filter = tag?.toLowerCase();

  const highlighted = filter
    ? highlightedProjects().filter((p) => matchesTag(p.tags, filter))
    : highlightedProjects();
  const past = filter
    ? pastProjects().filter((p) => matchesTag(p.tags, filter))
    : pastProjects();

  // For the filter strip: union of all distinct tags across projects
  const allTags = Array.from(
    new Set([...highlightedProjects(), ...pastProjects()].flatMap((p) => p.tags)),
  ).sort();

  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <h1 className="h-display">Projects</h1>
        <div className="flex flex-wrap items-center gap-2">
          <span className="label-mono mr-2">Filter</span>
          {filter ? (
            <Link
              href="/projects"
              className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 border border-[var(--fg)] rounded text-[var(--fg)]"
            >
              clear ✕
            </Link>
          ) : null}
          {allTags.map((t) => (
            <TagPill key={t} tag={t} variant="project" />
          ))}
        </div>
      </header>

      <RailLayout
        sections={[
          {
            id: 'highlighted',
            label: 'Highlighted',
            children:
              highlighted.length > 0 ? (
                <div className="space-y-6">
                  {highlighted.map((p, i) => (
                    <ProjectCard key={p.slug} project={p} index={i} />
                  ))}
                </div>
              ) : (
                <p className="text-[var(--fg-muted)]">No matching projects.</p>
              ),
          },
          {
            id: 'past',
            label: 'Past',
            children:
              past.length > 0 ? (
                <div className="space-y-6">
                  {past.map((p, i) => (
                    <ProjectCard key={p.slug} project={p} index={i} />
                  ))}
                </div>
              ) : (
                <p className="text-[var(--fg-muted)]">No matching projects.</p>
              ),
          },
          {
            id: 'open-source',
            label: 'Open source',
            children: (
              <ul className="space-y-4">
                {ossContributions.map((c) => (
                  <li key={c.name} className="border-t border-[var(--border)] pt-4">
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium hover:underline"
                    >
                      {c.name} ↗
                    </a>
                    <p className="mt-1 text-sm text-[var(--fg-muted)]">{c.description}</p>
                  </li>
                ))}
              </ul>
            ),
          },
        ]}
      />
    </div>
  );
}
```

- [ ] **Step 5: Create `app/projects/[slug]/page.tsx`**

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { allProjects, projectBySlug } from '@/content/projects';
import { caseStudyExists } from '@/lib/case-studies';
import { TagPill } from '@/components/TagPill';
import { MdxBody } from '@/components/Mdx';

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return allProjects.filter((p) => p.caseStudy).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project || !project.caseStudy) return {};
  return {
    title: project.name,
    description: project.tagline,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project || !project.caseStudy || !caseStudyExists(slug)) {
    notFound();
  }
  const { default: CaseStudy } = await import(`@/content/case-studies/${slug}.mdx`);

  return (
    <article className="space-y-8">
      <header className="space-y-4">
        <p className="label-mono">
          <a href="/projects" className="hover:text-[var(--fg)]">← Projects</a>
        </p>
        <h1 className="h-display">{project.name}</h1>
        <p className="text-lg leading-relaxed text-[var(--fg-muted)] max-w-prose">
          {project.tagline}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <TagPill key={t} tag={t} variant="project" />
          ))}
        </div>
      </header>
      <MdxBody>
        <CaseStudy />
      </MdxBody>
    </article>
  );
}
```

- [ ] **Step 6: Verify**

```bash
npm run typecheck
npm run lint
npm run build
```

Expected: build emits `/projects` plus `/projects/transac-ai` and `/projects/plamatio` as static pages.

- [ ] **Step 7: Visually verify**

```bash
npm run dev
```

Open:
- `/projects` — three rail sections (Highlighted, Past, Open source); filter strip at top works (click `Go` → URL becomes `/projects?tag=go`, list filters).
- `/projects/transac-ai` — case study renders (h1 = "Transac AI", tagline below, MDX body with sections).
- `/projects/qvikchat` — should 404 (no case study).

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: /projects index, /projects/[slug] case studies"
```

---

## Task 21: `/writing` and `/writing/[slug]`

**Files:**
- Create: `app/writing/page.tsx`
- Create: `app/writing/[slug]/page.tsx`
- Create: `components/Toc.tsx`

**Why:** Spec §6.5, §6.6.

- [ ] **Step 1: Create `components/Toc.tsx`**

```tsx
'use client';

import { useEffect, useMemo, useState } from 'react';

type Heading = { id: string; text: string; level: 2 | 3 };

export function Toc() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>('article h2[id], article h3[id]'),
    );
    const list: Heading[] = nodes.map((n) => ({
      id: n.id,
      text: n.innerText,
      level: n.tagName === 'H2' ? 2 : 3,
    }));
    setHeadings(list);

    if (list.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '0px 0px -70% 0px', threshold: 0 },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const items = useMemo(() => headings, [headings]);
  if (items.length === 0) return null;

  return (
    <nav aria-label="Table of contents" className="space-y-2 text-sm">
      <p className="label-mono">On this page</p>
      <ul className="space-y-1.5">
        {items.map((h) => (
          <li key={h.id} className={h.level === 3 ? 'pl-4' : ''}>
            <a
              href={`#${h.id}`}
              className={
                active === h.id
                  ? 'text-[var(--fg)]'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
```

- [ ] **Step 2: Create `app/writing/page.tsx`**

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts, getAllTags } from '@/lib/mdx';
import { PostCard } from '@/components/PostCard';
import { TagPill } from '@/components/TagPill';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Notes on distributed systems, GenAI, and software engineering.',
};

export default function WritingPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <h1 className="h-display">Writing</h1>
        <p className="text-lg text-[var(--fg-muted)] max-w-prose">
          Notes on distributed systems, GenAI tooling, and whatever I'm debugging that week.
        </p>
        {tags.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="label-mono mr-2">Filter</span>
            {tags.map((t) => (
              <TagPill key={t} tag={t} variant="post" />
            ))}
          </div>
        ) : null}
      </header>

      {posts.length === 0 ? (
        <p className="text-[var(--fg-muted)]">No posts yet.</p>
      ) : (
        <div className="space-y-6">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 3: Create `app/writing/[slug]/page.tsx`**

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllPosts, getPostMeta } from '@/lib/mdx';
import { TagPill } from '@/components/TagPill';
import { MdxBody } from '@/components/Mdx';
import { Toc } from '@/components/Toc';
import { site } from '@/content/site';

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostMeta(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary ?? site.description,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: 'article',
      publishedTime: `${post.date}T00:00:00Z`,
      tags: post.tags,
    },
  };
}

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPostMeta(slug);
  if (!post) notFound();

  const { default: Post } = await import(`@/content/blog/${slug}.mdx`);
  const editUrl = `${site.repoUrl}/edit/main/content/blog/${slug}.mdx`;
  const discussUrl = `mailto:${site.email}?subject=${encodeURIComponent(`Re: ${post.title}`)}`;

  return (
    <div className="lg:grid lg:grid-cols-[1fr_14rem] lg:gap-12">
      <article className="space-y-6 min-w-0">
        <header className="space-y-3">
          <p className="label-mono">
            <a href="/writing" className="hover:text-[var(--fg)]">← Writing</a>
          </p>
          <p className="font-mono text-xs text-[var(--fg-subtle)]">
            {formatDate(post.date)} · {post.readingTime}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
            {post.title}
          </h1>
          {post.tags?.length ? (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {post.tags.map((t) => (
                <TagPill key={t} tag={t} variant="post" />
              ))}
            </div>
          ) : null}
        </header>
        <MdxBody>
          <Post />
        </MdxBody>
        <footer className="border-t border-[var(--border)] pt-6 mt-12 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-[var(--fg-subtle)]">
          <a href={editUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--fg)]">
            Edit on GitHub ↗
          </a>
          <a href={discussUrl} className="hover:text-[var(--fg)]">
            Discuss
          </a>
        </footer>
      </article>
      <aside className="hidden lg:block">
        <div className="sticky top-20">
          <Toc />
        </div>
      </aside>
    </div>
  );
}
```

- [ ] **Step 4: Verify**

```bash
npm run typecheck
npm run lint
npm run build
```

Expected: build pre-renders `/writing` and one `/writing/[slug]` per migrated post.

- [ ] **Step 5: Visually verify**

```bash
npm run dev
```

Open `/writing` — list of posts. Click one — post renders with MDX styling, code blocks have Vitesse highlighting, TOC appears on the right (desktop only). Verify dark mode also styles code correctly (toggle theme).

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: /writing index and /writing/[slug] post pages"
```

---

## Task 22: `/writing/tags/[tag]`

**Files:**
- Create: `app/writing/tags/[tag]/page.tsx`

**Why:** Spec §6.7.

- [ ] **Step 1: Create `app/writing/tags/[tag]/page.tsx`**

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllPosts, getAllTags } from '@/lib/mdx';
import { PostCard } from '@/components/PostCard';
import { tagSlug, tagDisplay } from '@/lib/tags';

type Params = { tag: string };

export async function generateStaticParams(): Promise<Params[]> {
  return getAllTags().map((t) => ({ tag: tagSlug(t) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { tag } = await params;
  return {
    title: `Writing · ${tagDisplay(tag)}`,
    description: `Posts tagged "${tagDisplay(tag)}".`,
  };
}

export default async function TagPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { tag: slug } = await params;
  const posts = getAllPosts().filter((p) =>
    p.tags?.some((t) => tagSlug(t) === slug),
  );
  if (posts.length === 0) notFound();

  return (
    <div className="space-y-12">
      <header className="space-y-3">
        <p className="label-mono">
          <a href="/writing" className="hover:text-[var(--fg)]">← Writing</a>
        </p>
        <h1 className="h-display">{tagDisplay(slug)}</h1>
        <p className="text-[var(--fg-muted)]">{posts.length} post{posts.length === 1 ? '' : 's'}</p>
      </header>
      <div className="space-y-6">
        {posts.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify**

```bash
npm run typecheck
npm run lint
npm run build
```

Expected: build generates a `/writing/tags/[tag]` route per distinct tag.

- [ ] **Step 3: Visually verify**

```bash
npm run dev
```

`/writing` → click any tag pill → expect a filtered listing on `/writing/tags/<slug>`. Random unknown slug like `/writing/tags/nope` should 404.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: /writing/tags/[tag] per-tag listing"
```

---

## Task 23: `/reading`

**Files:**
- Create: `app/reading/page.tsx`

**Why:** Spec §6.8.

- [ ] **Step 1: Create `app/reading/page.tsx`**

```tsx
import type { Metadata } from 'next';
import { readingList } from '@/content/reading';
import { RailLayout } from '@/components/RailLayout';

export const metadata: Metadata = {
  title: 'Reading',
  description: 'A curated list of papers worth reading on AI, ML, NLP, and security.',
};

export default function ReadingPage() {
  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <h1 className="h-display">Reading list</h1>
        <p className="text-lg text-[var(--fg-muted)] max-w-prose">
          Papers I keep coming back to, grouped by topic. Mostly AI/ML, with a side of privacy and security.
        </p>
      </header>

      <RailLayout
        sections={readingList.map((group) => ({
          id: group.topic.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          label: group.topic,
          children: (
            <ul className="space-y-3">
              {group.papers.map((paper) => (
                <li key={paper.href}>
                  <a
                    href={paper.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-[3px]"
                  >
                    {paper.title} ↗
                  </a>
                  {paper.note ? (
                    <span className="ml-2 font-mono text-xs text-[var(--fg-subtle)]">
                      — {paper.note}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          ),
        }))}
      />
    </div>
  );
}
```

- [ ] **Step 2: Verify**

```bash
npm run typecheck
npm run lint
npm run build
```

- [ ] **Step 3: Visually verify**

```bash
npm run dev
```

`/reading` → four rail sections (General, Privacy & Security, NLP, Other). External links open in a new tab.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: /reading list page"
```

---

## Task 24: 404 page, sitemap, robots.txt

**Files:**
- Create: `app/not-found.tsx`
- Create: `app/sitemap.ts`
- Create: `app/robots.ts`

**Why:** Spec §6.9, §9.

- [ ] **Step 1: Create `app/not-found.tsx`**

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: '404' };

export default function NotFound() {
  return (
    <div className="py-16 space-y-6">
      <p className="font-mono text-6xl text-[var(--fg-subtle)]">404</p>
      <p className="text-lg text-[var(--fg-muted)]">This page doesn't exist.</p>
      <p>
        <Link href="/" className="font-mono text-sm hover:underline">
          ← Home
        </Link>
      </p>
    </div>
  );
}
```

- [ ] **Step 2: Create `app/sitemap.ts`**

```ts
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
```

- [ ] **Step 3: Create `app/robots.ts`**

```ts
import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/url';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
```

- [ ] **Step 4: Verify**

```bash
npm run typecheck
npm run lint
npm run build
```

Expected: build emits `/sitemap.xml` and `/robots.txt`.

- [ ] **Step 5: Spot-check sitemap**

```bash
npm run dev
```

Open `http://localhost:3000/sitemap.xml`. Confirm it lists `/`, `/about`, `/projects`, `/writing`, `/reading`, both case studies, every post, every tag URL.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: 404 page, sitemap, robots.txt"
```

---

## Task 25: RSS feed and middleware redirect

**Files:**
- Create: `app/rss.xml/route.ts`
- Create: `middleware.ts`

**Why:** Spec §9, §8.

- [ ] **Step 1: Create `app/rss.xml/route.ts`**

```ts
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

export const revalidate = ONE_HOUR;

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
```

- [ ] **Step 2: Create `middleware.ts`**

```ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export const config = {
  matcher: ['/blog', '/blog/:path*'],
};

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = url.pathname.replace(/^\/blog/, '/writing') || '/writing';
  return NextResponse.redirect(url, 308);
}
```

- [ ] **Step 3: Verify**

```bash
npm run typecheck
npm run lint
npm run build
```

- [ ] **Step 4: Spot-check the feed and redirect**

```bash
npm run dev
```

- Visit `http://localhost:3000/rss.xml` — expect valid RSS with one `<item>` per published post (drafts excluded in production builds; in dev they'll show).
- Visit `http://localhost:3000/blog` — expect 308 redirect to `/writing`.
- Visit `http://localhost:3000/blog/qvikchat-rag-chatbot` — expect 308 redirect to `/writing/qvikchat-rag-chatbot`.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: RSS feed and /blog → /writing middleware redirect"
```

---

## Task 26: Dynamic OG image route

**Files:**
- Create: `app/og/route.tsx`
- Create: `lib/og.ts`

**Why:** Spec §10.

- [ ] **Step 1: Create `lib/og.ts`**

```ts
import { absoluteUrl } from './url';

export function ogImageUrl(title: string, kicker?: string): string {
  const params = new URLSearchParams();
  params.set('title', title);
  if (kicker) params.set('kicker', kicker);
  return absoluteUrl(`/og?${params.toString()}`);
}
```

- [ ] **Step 2: Create `app/og/route.tsx`**

```tsx
import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const runtime = 'edge';
export const contentType = 'image/png';
export const size = { width: 1200, height: 630 };

export async function GET(req: Request): Promise<Response> {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get('title') ?? site.name;
  const kicker = searchParams.get('kicker') ?? site.title;

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          background: '#0a0a0a',
          color: '#f5f5f5',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          padding: '64px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: '#a3a3a3',
            letterSpacing: '0.02em',
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            fontSize: 80,
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            maxWidth: '90%',
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 22,
            color: '#737373',
            fontFamily: 'ui-monospace, SFMono-Regular, monospace',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
          }}
        >
          {kicker}
        </div>
      </div>
    ),
    { ...size },
  );
}
```

- [ ] **Step 3: Wire OG into existing pages' metadata**

Update each page that has `generateMetadata` or `metadata` to include `openGraph.images`.

In `app/about/page.tsx`, modify `metadata`:

```tsx
import { ogImageUrl } from '@/lib/og';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Pranav Kural — software engineer at AWS.',
  openGraph: {
    title: 'About',
    description: 'About Pranav Kural — software engineer at AWS.',
    images: [ogImageUrl('About', 'PRANAV KURAL')],
  },
};
```

In `app/projects/page.tsx`:

```tsx
import { ogImageUrl } from '@/lib/og';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Highlighted, past, and open-source projects by Pranav Kural.',
  openGraph: {
    title: 'Projects',
    description: 'Highlighted, past, and open-source projects.',
    images: [ogImageUrl('Projects', 'PRANAV KURAL')],
  },
};
```

In `app/projects/[slug]/page.tsx`, update `generateMetadata` body:

```tsx
import { ogImageUrl } from '@/lib/og';
// ...
return {
  title: project.name,
  description: project.tagline,
  openGraph: {
    title: project.name,
    description: project.tagline,
    images: [ogImageUrl(project.name, 'CASE STUDY')],
  },
};
```

In `app/writing/page.tsx`:

```tsx
import { ogImageUrl } from '@/lib/og';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Notes on distributed systems, GenAI, and software engineering.',
  openGraph: {
    title: 'Writing',
    description: 'Notes on distributed systems, GenAI, and software engineering.',
    images: [ogImageUrl('Writing', 'PRANAV KURAL')],
  },
};
```

In `app/writing/[slug]/page.tsx`, update `generateMetadata`:

```tsx
import { ogImageUrl } from '@/lib/og';
// inside generateMetadata, replace the openGraph block:
openGraph: {
  title: post.title,
  description: post.summary,
  type: 'article',
  publishedTime: `${post.date}T00:00:00Z`,
  tags: post.tags,
  images: [ogImageUrl(post.title, 'WRITING')],
},
```

In `app/reading/page.tsx`:

```tsx
import { ogImageUrl } from '@/lib/og';

export const metadata: Metadata = {
  title: 'Reading',
  description: 'A curated list of papers worth reading on AI, ML, NLP, and security.',
  openGraph: {
    title: 'Reading list',
    description: 'A curated list of papers worth reading.',
    images: [ogImageUrl('Reading list', 'PRANAV KURAL')],
  },
};
```

In `app/layout.tsx`'s root `metadata.openGraph`, add `images`:

```tsx
openGraph: {
  type: 'website',
  siteName: site.name,
  url: site.url,
  title: site.name,
  description: site.description,
  images: [ogImageUrl(site.name, 'PRANAV KURAL')],
},
```

- [ ] **Step 4: Verify**

```bash
npm run typecheck
npm run lint
npm run build
```

- [ ] **Step 5: Spot-check OG**

```bash
npm run dev
```

- Open `http://localhost:3000/og?title=Hello&kicker=TEST` — expect a 1200×630 PNG.
- Open any page, view source, find `<meta property="og:image">` — confirm it points at `/og?...`.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: dynamic OG image route + per-page metadata"
```

---

## Task 27: Playwright smoke test

**Files:**
- Create: `playwright.config.ts`
- Create: `tests/smoke.spec.ts`

**Why:** Spec §13.

- [ ] **Step 1: Install Playwright browsers**

```bash
npx playwright install --with-deps chromium
```

- [ ] **Step 2: Create `playwright.config.ts`**

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'npm run build && npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
```

- [ ] **Step 3: Create `tests/smoke.spec.ts`**

```ts
import { expect, test } from '@playwright/test';

test('homepage shows nav, name, and theme toggle works', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Pranav Kural' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'About' })).toBeVisible();

  // Toggle theme
  const toggle = page.getByRole('button', { name: /switch to (dark|light) theme/i });
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', /dark|light/);
});

test('clicking first project takes us somewhere reachable', async ({ page }) => {
  await page.goto('/');
  // First "Selected work" card has a link inside it
  const firstProjectLink = page.locator('section', { hasText: 'Selected work' }).getByRole('link').first();
  // Open in same tab via JS — handles target="_blank" too
  const href = await firstProjectLink.getAttribute('href');
  expect(href).not.toBeNull();
  if (href!.startsWith('http')) {
    // External — just assert it's a sensible URL
    expect(href).toMatch(/^https?:\/\//);
  } else {
    await firstProjectLink.click();
    await expect(page).toHaveURL(new RegExp(href!));
  }
});

test('writing index → first post page renders', async ({ page }) => {
  await page.goto('/writing');
  const postLink = page.locator('article').first().getByRole('link').first();
  await postLink.click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('writing tag page filters posts', async ({ page }) => {
  await page.goto('/writing');
  const firstTag = page.locator('a[href^="/writing/tags/"]').first();
  if (await firstTag.count() === 0) test.skip();
  await firstTag.click();
  await expect(page).toHaveURL(/\/writing\/tags\//);
  await expect(page.locator('article').first()).toBeVisible();
});
```

- [ ] **Step 4: Run the suite**

```bash
npm run test:e2e
```

Expected: all tests pass. (If `writing tag page filters posts` is skipped because there are no tag pills yet — that's acceptable; it'll run once posts have tags.)

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "test: add Playwright smoke suite"
```

---

## Task 28: `vercel.ts` config and deployment prep

**Files:**
- Create: `vercel.ts`

**Why:** Spec §14. Set framework, optional headers/redirects (we already redirect via middleware, but adding here documents intent).

- [ ] **Step 1: Create `vercel.ts`**

```ts
import { type VercelConfig } from '@vercel/config/v1';

export const config: VercelConfig = {
  framework: 'nextjs',
  buildCommand: 'next build',
};
```

(If `@vercel/config` is not installed yet, install it.)

```bash
npm install --save-dev @vercel/config
```

- [ ] **Step 2: Verify**

```bash
npm run typecheck
npm run build
```

- [ ] **Step 3: Update `package.json`** to add `@vercel/config` if `npm install` didn't update it.

`package.json` should now include in `devDependencies`:

```json
"@vercel/config": "^1.0.0"
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore: add vercel.ts project config"
```

---

## Task 29: README and final polish

**Files:**
- Create: `README.md`

**Why:** Quick orientation for future-you.

- [ ] **Step 1: Create `README.md`**

````markdown
# prime-portfolio

Pranav Kural's personal site at `pkural.ca`. Next.js 16 + Tailwind v4 + MDX.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Content

- **Site / bio / experience**: `content/site.ts`, `content/bio.ts`, `content/experience.ts`
- **Projects**: one file per project under `content/projects/` plus `index.ts` re-export
- **Reading list**: `content/reading.ts`
- **OSS contributions**: `content/oss.ts`
- **Blog posts**: drop a `.mdx` into `content/blog/`. Frontmatter:
  ```yaml
  ---
  title: Post title
  date: 2026-05-29
  summary: One-liner for the index
  tags: [Distributed Systems, GenAI]
  draft: true   # hidden in production builds
  ---
  ```
- **Case studies**: optional `.mdx` in `content/case-studies/<slug>.mdx`. Set `caseStudy: true` on the matching project.

## Scripts

- `npm run dev` — local server
- `npm run build` — production build
- `npm run typecheck` — strict TS check
- `npm run lint` — ESLint via `next lint`
- `npm run test:e2e` — Playwright smoke
- `npm run migrate` — re-run the Quarto → MDX migration (one-shot)

## Deployment

Pushed to Vercel via the `main` branch. Preview deploys on every PR.
````

- [ ] **Step 2: Verify**

```bash
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

All four must pass.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "docs: add README"
```

---

## Task 30: Final visual sweep

**Files:** none — this is a manual QA pass.

**Why:** Catch anything that fell through the cracks before declaring done. Use the spec §6 page descriptions as the checklist.

- [ ] **Step 1: Start the production server**

```bash
npm run build && npm run start
```

- [ ] **Step 2: Walk every page (light theme)**

Tick off in order:

- [ ] `/` — display heading, intro, CURRENTLY strip, three featured projects with index prefixes, three recent posts, Elsewhere row, single-line footer.
- [ ] `/about` — six rail sections (Now, Background, Work, Education, Resume, Elsewhere). Sticky labels on desktop.
- [ ] `/projects` — three rail sections (Highlighted, Past, Open source). Filter strip works (`?tag=` updates list). Index prefixes render. Case-study links go to detail pages.
- [ ] `/projects/transac-ai` — H1, tagline, tag pills, MDX body with sections.
- [ ] `/projects/plamatio` — same.
- [ ] `/projects/qvikchat` — should 404.
- [ ] `/writing` — list of posts with date + reading-time mono strip, summaries, tag pills.
- [ ] `/writing/<any slug>` — header strip, H1, tags, MDX body, code blocks themed correctly, TOC visible on lg+, Edit/Discuss footer.
- [ ] `/writing/tags/<slug>` — pre-filtered listing.
- [ ] `/reading` — four rail sections, external links open in new tab.
- [ ] `/404` (visit `/asdf`) — large mono 404, "← Home" link.
- [ ] `/rss.xml` — valid feed.
- [ ] `/sitemap.xml` — full URL list.
- [ ] `/blog/qvikchat-rag-chatbot` — redirects to `/writing/qvikchat-rag-chatbot`.

- [ ] **Step 3: Walk three pages in dark theme**

Click the theme toggle, repeat `/`, a writing post (verify code block colors), and `/projects` in dark mode. Confirm contrast still works.

- [ ] **Step 4: Mobile viewport**

Open dev tools, set viewport to 375×667. Walk `/`, `/about`, `/projects`, `/writing`, a post. Confirm:
- Nav fits without overflow.
- Rail labels stack above content (no sticky on mobile).
- MetaRow stacks (period/location below content).
- Code blocks scroll horizontally without breaking layout.

- [ ] **Step 5: Run Lighthouse on `/`**

In Chrome DevTools → Lighthouse → Mobile + Performance/Accessibility/Best Practices/SEO. Confirm scores ≥ 90 (target ≥ 95 per spec, but record actuals — anything < 90 is a real bug to file). Note the LCP value.

- [ ] **Step 6: Stop server, commit any cleanup**

If the sweep surfaced trivial fixes (typos, wrong tag in metadata, missing tag pill), fix and commit. If anything more substantial, write a follow-up task in `docs/superpowers/specs/2026-06-05-prime-portfolio-design.md` §16 "Open items".

```bash
git add -A
git commit -m "chore: post-sweep polish" || echo "nothing to commit"
```

- [ ] **Step 7: Final summary**

The site is now complete. Next steps for the user:

1. Push the repo to GitHub.
2. Connect to Vercel, add the custom domain `pkural.ca`.
3. Update `site.repoUrl` in `content/site.ts` if the GitHub repo path differs.
4. Optionally hand-port the deferred Jupyter notebook post (`deep-learning-applied-to-textual-data`) to MDX.

Tell the user the implementation is done and offer the deployment hand-off.

---

## Self-review notes

- Spec §1–§16 covered task-by-task: bootstrap (T1), tokens & fonts (T2–T3), types (T4), content (T5–T7), helpers (T8–T10), components (T11–T15), migration (T16), assets (T17), pages (T18–T23), 404/sitemap (T24), RSS/middleware (T25), OG (T26), tests (T27), Vercel config (T28), README (T29), QA (T30).
- Performance budgets (§12) are checked in T30 step 5 manually — no automated budget enforcement is in scope.
- Accessibility (§11): skip-link in T2, focus styles in T3, ThemeToggle uses `aria-pressed` in T14, TagPill `<a>`-vs-`<span>` in T12, code-block aria handled by rehype-pretty-code defaults.
- "TBD"/"TODO" scan: none in the plan body.
- Method/property naming consistency: `featuredProjects()`, `highlightedProjects()`, `pastProjects()`, `projectBySlug()` declared in T6 and used in T18, T20. `getAllPosts()`, `getPostMeta()`, `getAllTags()`, `getPostsByTag()` declared in T9 and used in T18, T21, T22, T25. Both consistent.
