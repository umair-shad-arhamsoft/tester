# Offshore Employee — Next.JS

Lightweight full-stack TypeScript monorepo (Express + Vite + React + Drizzle).

## Prerequisites
- Node.js 18+ (recommended)
- npm (or compatible package manager)

## Install
Run from the repository root:

```bash
npm install
```

## Development
Starts the Express backend (which proxies to Vite) with HMR for the client.

```bash
npm run dev
```

Open http://localhost:5000 in your browser (dev server default).

## Build & Production
Build both server and client, then run the production server:

```bash
npm run build
npm run start
```

## Helpful scripts
- `npm run dev` — development server (Express + Vite HMR)
- `npm run build` — build for production
- `npm run start` — run production build
- `npm run check` — TypeScript type check
- `npm run db:push` — push Drizzle schema to the database (optional)

## Database / Persistence
This project includes Drizzle ORM for database schemas. By default the repo ships with an in-memory storage implementation for local development; data will not persist across restarts.

To enable a Postgres database for persistence:

1. Set `DATABASE_URL` (example):

```bash
export DATABASE_URL="postgres://user:password@localhost:5432/dbname"
```

2. Run migrations / push schema:

```bash
npm run db:push
```

3. Start the app normally (`npm run dev` or `npm run start`).

## Project Layout
- `client/` — React + Vite frontend
- `server/` — Express backend (entry: `server/index.ts`)
- `shared/` — shared Drizzle schema and Zod types

See `CLAUDE.md` for additional architecture notes and commands.

## Troubleshooting
- If ports are already in use, stop other dev servers or change the port in `server/index.ts`.
- If type errors block compilation, run `npm run check` to inspect TypeScript diagnostics.

## License
MIT
