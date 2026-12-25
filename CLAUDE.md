# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev        # dev server at http://localhost:3000
npm run build      # runs prebuild (scripts/generate-rss.mjs) then next build -> ./out
npm run lint       # eslint (next core-web-vitals + typescript + prettier)
npm run lint:fix
npm run format     # prettier --write .
```

There is no test suite. Check changes with `npm run lint` and `npm run build`. The build also catches anything that breaks static export.

## Architecture

Personal portfolio and blog built with Next.js 16 (App Router), React 19 and Tailwind CSS v4. It is deployed to GitHub Pages at https://fmuiin.github.io by `.github/workflows/deploy.yml` on every push to `main`.

**Static export only.** `next.config.ts` sets `output: "export"` and `images.unoptimized`. That means no API routes, server actions, middleware, or request-time server code. Dynamic routes (`app/posts/[slug]`, `app/works/[slug]`) need `generateStaticParams`. In this Next version `params` is a `Promise`, so it must be awaited. Anything that needs a backend runs client-side.

**Content lives in two places:**
- Blog posts: `content/blog/*.mdx` with front matter `title`, `excerpt`, `date`, `tags`. `lib/mdx.ts` reads them with `fs` at build time, and `components/shared/MdxContent.tsx` renders them through `next-mdx-remote` with remark-gfm, rehype-slug and rehype-highlight. The file name is the slug.
- Everything else is typed TS data in `content/data/*.ts`, for example `projects.ts` (drives `/works/[slug]`) and `home.ts` (homepage text, products, approach, jobs, talks). The shared types are in `types/index.ts`.

**RSS and sitemap are generated before the build.** `scripts/generate-rss.mjs` writes `public/feed.xml` and `public/sitemap.xml`, and both files are committed. The script keeps its own hardcoded `projectSlugs` list and static page list. When you add, remove or rename a project in `content/data/projects.ts` or a top-level page, update that script too.

**Notes (`/notes`) use Supabase from the browser.** The values in `lib/notes-config.ts` come from `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. In CI they are GitHub Actions *variables*; locally they go in `.env.local`. When they are unset, `notesConfigured` is false, the Notes footer link (`toolItems` in `lib/constants.ts`) is hidden and `NotesApp` shows nothing. Privacy depends entirely on row level security in `supabase/notes.sql`. Only the publishable/anon key ever goes in this public repo, never a `service_role` key. The README has the setup steps.

**Invoice (`/invoice`)** is a fully client-side generator: `components/invoice/*`, `lib/invoice.ts` and `content/data/invoice.ts`.

**Styling:** design tokens (colours, radius, easing) are in the `:root` block of `app/globals.css`. Components often use them inline through `var(--color-…)`. Homepage-only styles are in `app/home.css`, scoped under `.home`. Use `cn()` from `lib/utils.ts` (clsx + tailwind-merge) to combine classes. The `@/*` import alias points to the repo root. Site-wide metadata and nav links are in `lib/constants.ts`.

`fmuiin.md` is the original brief and prompt for the site. Use it for background on its intent and tone, not as a spec of the current code.
