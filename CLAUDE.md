# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## IMPORTANT: Docs-First Requirement

**Before writing any code, you MUST first check the `/docs` directory for relevant documentation.** If a docs file exists that covers the feature, component, API, or pattern you are about to implement, read it and follow its guidance. Only proceed to write code after consulting applicable docs. This applies to all code generation — new files, edits, and refactors alike.

## Commands

```bash
npm run dev      # Start dev server (Turbopack by default in Next.js 16)
npm run build    # Production build (Turbopack by default)
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test framework is configured yet.

## Stack

- **Next.js 16.2.1** with App Router (`src/app/`)
- **React 19.2.4** — see breaking changes in `node_modules/next/dist/docs/`
- **TypeScript 5** with strict mode; path alias `@/*` → `./src/*`
- **Tailwind CSS 4** via `@tailwindcss/postcss`

## Next.js 16 Breaking Changes

Read `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md` for full details. Key changes:

- **Async Request APIs** — `cookies()`, `headers()`, `draftMode()`, `params`, and `searchParams` are now async only; synchronous access removed. Always `await` them.
- **`middleware` → `proxy`** — rename `middleware.ts` to `proxy.ts` and the exported function to `proxy`. The `edge` runtime is unsupported in `proxy`; use `middleware` if you need `edge`.
- **Turbopack is default** — `next dev` and `next build` use Turbopack. Custom webpack configs will cause build failures unless you pass `--webpack`.
- **PPR** — `experimental.ppr` removed; use `cacheComponents: true` in `next.config.ts` instead.
- **`unstable_cacheLife` / `unstable_cacheTag`** — drop the `unstable_` prefix; import directly from `next/cache`.
- **New cache APIs** — `updateTag` (read-your-writes) and `refresh` (refresh client router from Server Actions) are available from `next/cache`.
- **Image/OG params are async** — `params` and `id` in `opengraph-image`, `twitter-image`, `icon`, `apple-icon` generating functions are now Promises.
- **`sitemap` `id` is async** — the `id` param passed to sitemap generating functions is now a Promise.
- **Node.js 20.9+ required** — Node 18 no longer supported.

- /docs/Ui.md
- /docs/data-fetching.md

## Architecture

App Router layout — all routes live under `src/app/`. Server Components are the default; add `'use client'` only when needed. Route handlers go in `src/app/*/route.ts`. Proxy (formerly middleware) goes in `proxy.ts` at the project root.
