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
- `npm run lint` — ESLint
- `npm run test:e2e` — Playwright smoke
- `npm run migrate` — re-run the Quarto → MDX migration (one-shot)

## Deployment

Pushed to Vercel via the `main` branch. Preview deploys on every PR.
