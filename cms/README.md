# Pacoel.dev Sanity Studio (`cms/`)

Isolated **Sanity Studio v6** workspace for managing portfolio settings, case studies, experience entries, skill groups, and engineering notes.

## Setup

1. Install dependencies inside `cms/`:
   ```sh
   npm --prefix cms install
   ```
2. Copy `.env.example` to `.env.local` and set your Sanity project identifiers:
   ```sh
   SANITY_STUDIO_PROJECT_ID=your_project_id
   SANITY_STUDIO_DATASET=production
   ```
3. Launch Studio locally:
   ```sh
   npm run cms:dev
   ```

## Commands (Run from Repository Root)

- `npm run cms:dev`: Start local Sanity Studio development server.
- `npm run cms:typecheck`: Validate TypeScript types across all Sanity schemas and configuration.
- `npm run cms:build`: Build production Studio bundle.

## Schema Synchronization

Any field change inside `cms/schemas/` must be mirrored in:
1. `src/features/portfolio-content/content-types.ts`
2. `src/features/portfolio-content/portfolio-query.ts`
3. `src/content/portfolio-defaults.ts`
4. `src/features/portfolio-content/projections.ts`

See [docs/CMS-GUIDE.md](../docs/CMS-GUIDE.md) for full details.
