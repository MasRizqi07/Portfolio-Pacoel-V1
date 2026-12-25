# AGENTS.md: Pacoel.dev Portfolio Repository Guide

This file governs engineering, UI/UX, content, and verification work inside `pacoel-portfolio`.

## Required Reading Order

1. For any UI, layout, typography, color, or copy change, read `DESIGN.md` first for visual direction, then apply the Anti-Slop v4.1.0 filter (`antislop`, `antislop-ui`, `antislop-human`, `antislop-layoutmobile`, `antislop-copywriting`, `antislop-code`).
2. Never use em dashes (`U+2014`) in UI copy, metadata, or prose.
3. Never invent projects, metrics, testimonials, or unverified dates. All portfolio entries must reflect verified evidence or explicit placeholders.
4. Keep both Light Mode (`:root`) and Dark Mode (`.dark`) WCAG AA compliant (`>= 4.5:1` normal text, `>= 3:1` large text and UI boundaries).

## Architecture Overview

- **Public site:** Vite + React 18 + TypeScript + Tailwind CSS v3 + React Router 7 + TanStack Query 5 (`src/`).
- **Headless CMS:** Isolated Sanity Studio v6 (`cms/`). Schema changes in `cms/schemas/` must stay synchronized with Zod schemas in `src/features/portfolio-content/content-types.ts`, GROQ queries in `src/features/portfolio-content/portfolio-query.ts`, and read-model projections in `src/features/portfolio-content/projections.ts`.
- **Fallback data:** `src/content/portfolio-defaults.ts` guarantees the public portfolio remains complete and honest even when Sanity env vars are unset or unreachable.

## Verification Commands

Run full quality checks before declaring work complete:

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run cms:typecheck
npm run test:e2e
```

## Project Documentation

- [DESIGN.md](DESIGN.md): Canonical visual tokens, typography, and WCAG AA+ contrast matrix.
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): Content boundary, read-model projections, routing, theming, and accessibility architecture.
- [docs/CMS-GUIDE.md](docs/CMS-GUIDE.md): Sanity Studio setup, schemas, and 5-file synchronization protocol.
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): Static hosting configuration and SPA rewrite rules.

## Project-Local Skills

- `.agents/skills/pacoel-portfolio-cms-sync/SKILL.md`: Keep Sanity Studio schemas, Zod validators, GROQ queries, and read-model projections synchronized.
- `.agents/skills/pacoel-portfolio-release-gate/SKILL.md`: Execute the full build, contrast, responsive Playwright E2E, and Anti-Slop 4-Block Delivery Gate.
