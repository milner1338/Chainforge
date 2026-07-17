# ChainForge

A curated Web3 directory to discover the best blockchain tools — wallets, DEXs,
bridges, launchpads, analytics, AI tools, infrastructure and developer
resources.

Built as a production-grade SaaS site with **Next.js 15**, **TypeScript**,
**Tailwind CSS v4**, **shadcn/ui**, **Framer Motion** and **Lucide**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description                     |
| --------------- | ------------------------------- |
| `npm run dev`   | Start the development server    |
| `npm run build` | Create a production build       |
| `npm run start` | Run the production server       |
| `npm run lint`  | Lint the codebase with ESLint   |

## Architecture

Feature-based, scalable structure. There is no backend for the MVP — all data
lives in JSON and is read through a single data-access layer (`src/lib/directory.ts`)
so a future database migration only touches that file.

```
src/
  app/          # App Router routes + global styles
  components/
    ui/         # shadcn/ui primitives
    layout/     # navbar, footer, mobile nav
    shared/     # reusable presentational components
  data/         # categories (with icons) + tools.json
  hooks/        # reusable client hooks
  lib/          # site config, cn() util, data-access layer
  types/        # shared TypeScript types
  utils/        # pure formatting helpers
```

Design tokens (colors, radius, shadows, typography) are defined once in
`src/app/globals.css`.

## Roadmap

The product is built in phases: foundation & design system → landing → explore
(search + filters) → tool detail & favorites → data population → responsive &
accessibility → performance & SEO.
