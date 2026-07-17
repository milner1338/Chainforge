# ChainForge — Agent Guide

ChainForge is a curated Web3 tools directory built as a production-grade SaaS
marketing/discovery site.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first config in `src/app/globals.css`)
- **shadcn/ui** (Radix primitives, `nova` preset) in `src/components/ui`
- **Framer Motion** for subtle motion, **Lucide** for icons
- No backend for the MVP — data lives in JSON and is read through a single
  data-access layer.

## Project structure

```
src/
  app/            # routes (App Router) + globals.css
  components/
    ui/           # shadcn primitives (generated; edit sparingly)
    layout/       # navbar, footer, mobile nav
    shared/       # reusable presentational pieces (cards, containers, motion)
  data/           # source data: categories.ts (icons) + tools.json
  hooks/          # reusable client hooks
  lib/            # site-config, utils (cn), directory (data-access layer)
  types/          # shared TypeScript types
  utils/          # pure formatting/helper functions
```

## Conventions

- All directory reads go through `src/lib/directory.ts`. To migrate to a
  database later, reimplement those functions only — do not read `tools.json`
  from components.
- Design tokens (colors, radius, shadows) are defined once in `globals.css`.
  Use semantic Tailwind classes (`bg-primary`, `text-muted-foreground`, …)
  rather than hard-coded hex values.
- Reuse `Container`, `SectionHeading`, `Reveal`, and the `ui/*` primitives
  instead of duplicating markup.
- Keep components modular and prefer extending existing ones.

## Commands

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run lint` — ESLint (must pass before every PR)

## Build phases

The product is built in approved phases (foundation → landing → explore →
detail/favorites → data → responsive/a11y → performance/SEO). Do not
regenerate completed work; modify only affected files.
