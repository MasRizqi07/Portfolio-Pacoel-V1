# Project Structure

## Classification

- **Project type**: Frontend SPA
- **Runtime**: Browser application; no API server or database exists in this repository.
- **Build/deploy boundary**: One Vite application producing static assets in `dist/`.
- **Entry points**: `index.html` loads `src/main.tsx`; `src/App.tsx` provides application providers and React Router routes.

## Measured Source Layout

Discovery: recursive file count under `src/`, excluding generated `dist/` and dependencies.

| Layer / directory | Files | Responsibility |
|---|---:|---|
| `src/` root | 5 | App shell, entry point, global styles, Vite type declarations |
| `src/assets/` | 1 | Portfolio profile image |
| `src/components/` | 10 | Portfolio page sections, navigation, footer |
| `src/components/ui/` | 49 | Reusable Radix/shadcn-style UI primitives |
| `src/hooks/` | 2 | Shared responsive and toast hooks |
| `src/lib/` | 1 | Shared class-name utility |
| `src/pages/` | 2 | Home and not-found route views |
| `src/test/` | 2 | Vitest setup and application tests |
| **Total** | **72** | TypeScript/TSX, CSS, and image source files |

## Functional Areas

- Public portfolio home: hero, about, skills, projects, philosophy, experience, contact.
- Public not-found route.
- Shared UI primitives and utility hooks.
- Contact draft via the visitor's `mailto:` handler; no server submission.
- No existing CMS, auth, persistent content store, API, or analytics integration.

## Layer Boundaries

- **Presentation**: `src/pages/`, `src/components/`, `src/components/ui/`.
- **Application/bootstrap**: `src/main.tsx`, `src/App.tsx`.
- **Shared utilities**: `src/hooks/`, `src/lib/`.
- **Data access**: none in the current repository.
- **Content source**: portfolio content is currently embedded in section components.

## Runtime Routes

- `/` renders `src/pages/Index.tsx` and its section components.
- `*` renders `src/pages/NotFound.tsx`.

## Configuration Files

- `package.json` / `package-lock.json`: scripts and dependency constraints.
- `vite.config.ts`: Vite dev/build configuration and `@` alias.
- `vitest.config.ts`: jsdom unit-test configuration.
- `playwright.config.ts`: Playwright configuration wrapper.
- `tsconfig*.json`: application and tooling TypeScript settings.
- `tailwind.config.ts`, `postcss.config.js`, `components.json`: styling and UI generation configuration.
- `eslint.config.js`: ESLint flat configuration.

## Architecture Constraints

- Preserve the existing single static frontend deployment boundary.
- Sanity is an external content source and authoring tool, not a local database.
- Keep public content reads read-only; authoring credentials must never enter the browser bundle.
- The Sanity project/dataset and the public site hosting target are not configured in this repository.
