# Existing Technology Stack

## Language and Runtime

- TypeScript declared at `^5.8.3`; browser code targets ES2020.
- Node.js is used for Vite, ESLint, TypeScript, and Vitest tooling. The repository does not currently pin an `engines.node` value.
- ESM package mode (`"type": "module"`).

## Frameworks and UI

- React `^18.3.1`, React DOM `^18.3.1`.
- Vite `^7.1.7`; current lock resolves the compatible Vite 7 line.
- `@vitejs/plugin-react-swc` `^3.11.0`.
- React Router DOM `7.18.7`.
- Tailwind CSS `^3.4.17`, Radix UI primitives, and `tailwindcss-animate`.
- Framer Motion `^12.37.0`.
- Lucide React `^0.462.0`.
- TanStack React Query `^5.83.0`.

## Existing Runtime Dependencies (ranges as declared)

`@hookform/resolvers ^3.10.0`; Radix packages: `@radix-ui/react-accordion ^1.2.11`, `alert-dialog ^1.1.14`, `aspect-ratio ^1.1.7`, `avatar ^1.1.10`, `checkbox ^1.3.2`, `collapsible ^1.1.11`, `context-menu ^2.2.15`, `dialog ^1.1.14`, `dropdown-menu ^2.1.15`, `hover-card ^1.1.14`, `label ^2.1.7`, `menubar ^1.1.15`, `navigation-menu ^1.2.13`, `popover ^1.1.14`, `progress ^1.1.7`, `radio-group ^1.3.7`, `scroll-area ^1.2.9`, `select ^2.2.5`, `separator ^1.1.7`, `slider ^1.3.5`, `slot ^1.2.3`, `switch ^1.2.5`, `tabs ^1.1.12`, `toast ^1.2.14`, `toggle ^1.1.9`, `toggle-group ^1.1.10`, `tooltip ^1.2.7`.

Other declared runtime dependencies: `@sanity/client 8.18.0`, `@sanity/image-url 2.2.0`, `baseline-browser-mapping ^2.10.8`, `caniuse-lite ^1.0.30001779`, `class-variance-authority ^0.7.1`, `clsx ^2.1.1`, `cmdk ^1.1.1`, `date-fns ^3.6.0`, `embla-carousel-react ^8.6.0`, `input-otp ^1.4.2`, `lucide-react ^0.462.0`, `next-themes ^0.3.0`, `react-day-picker ^8.10.1`, `react-hook-form ^7.61.1`, `react-resizable-panels ^2.1.9`, `recharts ^2.15.4`, `sonner ^1.7.4`, `tailwind-merge ^2.6.0`, `vaul ^0.9.9`, `zod 4.6.7`.

## Development Dependencies

`@eslint/js ^9.32.0`, `@playwright/test ^1.57.0`, `@tailwindcss/typography ^0.5.16`, `@testing-library/jest-dom ^6.6.0`, `@testing-library/react ^16.0.0`, `@types/node ^22.16.5`, `@types/react ^18.3.23`, `@types/react-dom ^18.3.7`, `@vitejs/plugin-react-swc ^3.11.0`, `autoprefixer ^10.4.21`, `eslint ^9.32.0`, `eslint-plugin-react-hooks ^5.2.0`, `eslint-plugin-react-refresh ^0.4.20`, `globals ^15.15.0`, `jsdom ^29.0.0`, `lovable-tagger ^1.1.13`, `postcss ^8.5.6`, `tailwindcss ^3.4.17`, `typescript ^5.8.3`, `typescript-eslint ^8.38.0`, `vite ^7.1.7`, `vitest 5.1.2`.

## Validation and Build Tooling

- ESLint: `npm run lint`.
- TypeScript project check: `npm run typecheck` (`tsc -b`).
- Vitest: `npm test`; jsdom + Testing Library.
- Production build: `npm run build`.
- Playwright acceptance coverage lives in `tests/e2e/portfolio.spec.ts`; a local Chromium install is required to run `npm run test:e2e`.

## Existing External Services

- Optional public, read-only Sanity content integration uses `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET`; the separate Sanity Studio package uses React `19.3.1`, Sanity `6.28.2`, and owner-provided Studio identifiers.
- The contact form builds a `mailto:` URL in the browser; it does not persist visitor submissions.
- No Sanity project, dataset, hosting account, or production domain is configured.

## Existing Constraint Relevant to Planned Work

- `@vitejs/plugin-react-swc` declares Vite peer support through Vite 7; keep the Vite major compatible.
- The app remains on React 18/Vite 7; Sanity Studio is isolated to avoid a React-major conflict.
- Root dependency audit reports zero vulnerabilities. The isolated Studio dependency graph currently reports 18 unresolved transitive advisories (13 moderate, 5 high); see the setup README before installation or publishing.
