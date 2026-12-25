---
name: pacoel-portfolio-cms-sync
description: Keep Sanity Studio schemas, GROQ queries, Zod validators, fallback defaults, and read-model projections synchronized in pacoel-portfolio.
---

# Pacoel Portfolio CMS Sync

Use this skill whenever adding, renaming, or changing fields in Sanity Studio (`cms/schemas/`) or portfolio content types (`src/features/portfolio-content/`).

## Sync Checklist

1. **Sanity Studio schema (`cms/schemas/`):** Add or edit fields with explicit validation rules (URL schemes limited to `http`/`https`/`mailto`, unique slugs, required image `alt` when an asset is attached). Register new document types in `cms/schemas/index.ts`.
2. **Zod boundary (`src/features/portfolio-content/content-types.ts`):** Mirror every new field in Zod. Make newly introduced fields optional or nullable so already-published Sanity documents never break runtime parsing.
3. **GROQ query (`src/features/portfolio-content/portfolio-query.ts`):** Project the new fields explicitly inside `portfolioQuery` and map asset IDs through `resolveImageUrl` where needed.
4. **Fallback defaults (`src/content/portfolio-defaults.ts`):** Provide verified fallback content with zero em dashes, zero buzzwords, and zero fabricated metrics.
5. **Read-model projections (`src/features/portfolio-content/projections.ts`):** Derive computed values (featured project selection, facets, cross-references, reading time) inside pure projection helpers instead of duplicating filter logic in React components.

## Required Verification

```sh
npm run cms:typecheck
npm run typecheck
npm test
```
