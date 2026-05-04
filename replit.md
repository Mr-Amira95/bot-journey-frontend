# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### BotJourney Homepage (`artifacts/botjourney`, preview: `/`)

Premium, highly interactive homepage for BotJourney — a B2B SaaS data intelligence platform.

**Features:**
- Immersive full-screen animated loader (data streaming simulation)
- 8 fully animated sections: Hero, Dashboard Showcase, AI Assistant, How It Works, Use Cases, Mobile, Why BotJourney, CTA
- Light/Dark mode (system detection + manual toggle)
- Arabic (RTL) / English (LTR) language support with full layout mirroring
- Framer Motion animations throughout (scroll-triggered, parallax, stagger)
- Recharts data visualizations (LineChart, BarChart, PieChart)
- Brand colors: Primary Orange #fd7112, Primary Blue #1474aa

**Key files:**
- `src/pages/Home.tsx` — main page composition
- `src/components/Loader.tsx` — immersive loader
- `src/components/Navbar.tsx` — sticky nav with controls
- `src/components/sections/` — all 8 page sections
- `src/context/ThemeContext.tsx` — dark/light mode
- `src/context/LanguageContext.tsx` — RTL/LTR language
- `src/lib/translations.ts` — EN/AR translations

### API Server (`artifacts/api-server`, preview: `/api`)

Express 5 backend API server.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
