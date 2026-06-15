# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start development server (Express + Vite HMR on port 5000)
npm run build     # Build for production (Vite client + esbuild server → dist/)
npm run start     # Run production build
npm run check     # TypeScript type checking (tsc)
npm run db:push   # Push Drizzle schema changes to PostgreSQL
```

There is no test runner configured.

## Architecture

This is a full-stack monorepo with three TypeScript workspaces served from a single Express server:

- **`client/`** — React 18 SPA built with Vite. Entry: `client/src/main.tsx`.
- **`server/`** — Express 5 backend. Entry: `server/index.ts`. Serves the Vite dev server in development and the built static files in production via `server/static.ts`.
- **`shared/`** — Drizzle ORM schema and Zod types shared between client and server.

In development, `tsx` runs the Express server which proxies to the Vite dev server. In production, `esbuild` bundles the server to `dist/index.cjs` and Vite outputs the client to `dist/public/`.

### Path Aliases

Defined in both `tsconfig.json` and `vite.config.ts`:
- `@/` → `client/src/`
- `@shared/` → `shared/`
- `@assets/` → `attached_assets/`

### Frontend Structure

Pages live in `client/src/pages/`. The home page (`Home.tsx`) composes section components in order: Hero → Edge → Quality → PerfectHire → Specialties → Consult → FAQ → Testimonials → Footer. Each section is its own file in `pages/`. The contact page is at `/contact` (`ContactPage.tsx`).

Routing uses Wouter. Routes are defined in `client/src/App.tsx`.

### UI & Styling

- Tailwind CSS with CSS variable-based theming (colors are all `hsl(var(--...))` tokens defined in `client/src/index.css`).
- Fonts: Inter (sans-serif) and Playfair Display (serif).
- 47 shadcn/ui components live in `client/src/components/ui/`. Use these before reaching for custom implementations.
- Dark mode is class-based (`darkMode: ["class"]`).

### Backend & Database

- `server/storage.ts` defines an `IStorage` interface. The default `MemStorage` implementation is in-memory; swap it for a DB-backed implementation when persistence is needed.
- Database schema is in `shared/schema.ts` using Drizzle ORM (PostgreSQL dialect). Currently only a `users` table.
- Drizzle config is in `drizzle.config.ts`; migrations land in `migrations/`.
