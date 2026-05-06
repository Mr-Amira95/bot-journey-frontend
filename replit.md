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
- Immersive full-screen animated loader
- 11 fully animated sections: Hero, Dashboard, AI Assistant, How It Works, Agentic AI, Industry Consultancy, Databricks Partner, Use Cases, Mobile, Why BotJourney, FAQ, CTA
- Light/Dark mode (system detection + manual toggle)
- Arabic (RTL) / English (LTR) language support with full layout mirroring
- Framer Motion animations throughout (scroll-triggered, parallax, stagger)
- Recharts data visualizations (LineChart, BarChart, PieChart)
- Brand colors: Primary #0F1B3D, Accent #E26B3D, Canvas #F2EEE5
- New logos (light/dark wordmark PNGs), local DM Mono font, 512px favicon

**Key files:**
- `src/pages/Home.tsx` — main page composition (10 sections)
- `src/components/Loader.tsx` — immersive loader
- `src/components/Navbar.tsx` — sticky nav; forces dark styling on /blog + /databricks
- `src/components/sections/` — all section components
- `src/components/sections/AgenticAISection.tsx` — Agentic AI section (animated workflow + use cases)
- `src/components/sections/IndustryConsultancy.tsx` — Industry consulting (6 industries)
- `src/components/sections/FAQSection.tsx` — Homepage FAQ accordion (7 questions, CTA to /faq)
- `src/pages/FAQ.tsx` — Dedicated FAQ page (6 categories, 34 Qs, search, deep links, sticky nav)
- `src/context/ThemeContext.tsx` — dark/light mode
- `src/context/LanguageContext.tsx` — RTL/LTR language
- `src/lib/translations.ts` — EN/AR translations (source of truth)

### API Server (`artifacts/api-server`, preview: `/api`)

Express 5 backend API server.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
