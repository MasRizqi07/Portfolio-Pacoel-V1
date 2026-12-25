# Architecture Guide

This document describes the technical architecture, data flow, accessibility guarantees, and performance strategy of `pacoel-portfolio`.

---

## 1. System Overview

The repository hosts two decoupled JavaScript workspaces:

1. **Public Portfolio (`src/`):** A static-build React 18 + TypeScript SPA bundled with Vite 7 and Tailwind CSS 3.4. It renders cleanly out of the box using verified local defaults (`src/content/portfolio-defaults.ts`) and upgrades seamlessly when connected to a public Sanity dataset.
2. **Headless CMS (`cms/`):** An isolated Sanity Studio v6 workspace with its own `package.json`, `tsconfig.json`, and React 19 runtime so Studio dependencies never leak into the public site bundle.

---

## 2. Unidirectional Content & Projection Pipeline

All external CMS payloads are treated as untrusted network inputs until validated.

```mermaid
flowchart TD
    Sanity["Sanity CDN API (Public Read)"] --> Query["portfolio-query.ts (GROQ + Image Builder)"]
    Query --> Zod["content-types.ts (Strict Zod Schema)"]
    Zod -->|Valid Payload| State["usePortfolioContent() (TanStack Query)"]
    Zod -->|Parse Failure / Offline| Fallback["portfolio-defaults.ts + Visible Error Alert + Retry"]
    Fallback --> State
    State --> Proj["projections.ts (Pure Read-Model Layer)"]
    Proj --> Views["React Pages & Section Components"]
```

### Layer Responsibilities

| Layer | File(s) | Responsibility |
| :--- | :--- | :--- |
| **Environment Guard** | `src/features/portfolio-content/sanity-client.ts` | Validates `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET`. Returns `null` when both are unset (unconfigured mode) and throws explicit errors on partial or malformed identifiers. |
| **Network & Normalization** | `src/features/portfolio-content/portfolio-query.ts` | Executes the single consolidated GROQ query (`settings`, `projects`, `experiences`, `skillGroups`, `notes`), filters `visible != false`, validates via `rawPortfolioResponseSchema`, and resolves Sanity image URLs. |
| **Runtime Contract** | `src/features/portfolio-content/content-types.ts` | Enforces max lengths, URL protocol allowlists (`http`, `https`, `mailto`), unique slugs for projects and notes, ISO date format (`YYYY-MM-DD`) for notes, and mandatory `alt` text whenever an image asset is attached. |
| **Query State** | `src/features/portfolio-content/use-portfolio-content.ts` | Wraps TanStack Query (`staleTime: 60_000`, `retry: 1`), exposes deterministic status states (`unconfigured`, `loading`, `ready`, `error`), and surfaces a `retry()` callback for manual recovery. |
| **Read-Model Projections** | `src/features/portfolio-content/projections.ts` | Pure, unit-tested selectors deriving `HomeReadModel`, `ProjectArchiveReadModel` (category/tech facets & search), `SkillGroupProjection` (cross-referencing skills against verified projects), `NotesArchiveReadModel` (chronological sorting & deterministic reading-time estimate), and slug resolvers. |

---

## 3. Routing, Code Splitting & Bundle Strategy

Routing uses `react-router-dom` v7 (`BrowserRouter`) configured in `src/App.tsx`:

- **Eager Primary Route:** `/` (`Index.tsx`) loads immediately for fast first paint.
- **Lazy Secondary Routes:** `/projects`, `/projects/:slug`, `/notes`, `/notes/:slug`, and `*` (`NotFound`) are loaded on demand via `React.lazy` inside a `<Suspense>` boundary with an accessible `role="status"` fallback.
- **Manual Rollup Chunks (`vite.config.ts`):** `react-vendor` (`react`, `react-dom`, `react-router-dom`), `motion` (`framer-motion`), and `query` (`@tanstack/react-query`) are split cleanly so no JavaScript chunk exceeds Vite's `500 kB` threshold.
- **Route Metadata & Scroll Management:** `ScrollManager` scrolls smoothly to `#hash` targets across route transitions and resets to top on new pages. `applyPageMetadata` (`src/lib/document-meta.ts`) keeps `<title>`, meta description, OpenGraph, and Twitter tags synchronized per route.

---

## 4. Dual-Theme & Design Token Architecture

Visual direction is governed by [DESIGN.md](../DESIGN.md) and implemented via semantic CSS custom properties in `src/index.css`:

- **Anti-FOUC Bootstrap:** An inline synchronous script in `index.html` checks `localStorage.getItem("pacoel-theme")` and `prefers-color-scheme: dark` before React mounts, toggling `.dark` on `<html>` and updating `<meta name="theme-color">`.
- **Theme Context:** Split across `src/lib/theme-context.ts` (context + `useTheme` hook) and `src/lib/theme.tsx` (`ThemeProvider`) to preserve Vite React Fast Refresh cleanly.
- **Self-Hosted Typography:** `@fontsource/instrument-serif`, `@fontsource/plus-jakarta-sans`, and `@fontsource/ibm-plex-mono` bundle WOFF2 assets locally so typography never depends on external CDN availability.
- **Media Budget:** Portrait assets are pre-converted to `.webp` (`src/assets/portraits/`). The primary hero portrait sets explicit `width`, `height`, `aspect-[4/5]`, and `fetchpriority="high"` without lazy loading to prevent layout shift (CLS).

---

## 5. Accessibility & Interaction Engineering

Every interactive surface adheres to WCAG 2.2 AA and Anti-Slop v4.1.0 hard gates:

- **Base Affordances:** `src/index.css` sets `cursor: pointer` on enabled controls and `cursor: not-allowed` on disabled controls once in `@layer base`, plus a `2px` high-contrast `:focus-visible` ring across both themes.
- **Modal Focus Management (`src/lib/focus-trap.ts`):** Both `CommandPalette` (`Ctrl/Cmd+K`) and the Hero Portrait Lightbox trap `Tab`/`Shift+Tab` inside the dialog, close on `Escape`, and restore focus to the triggering element on close.
- **ARIA Roving Tabs (`src/components/TechStackSection.tsx`):** Capability filter tabs implement `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-controls`, `aria-selected`, and `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation.
- **Touch Targets & Reflow:** All interactive controls target `>= 44x44px` minimum hit area. Layouts are verified across `320px`, `390px`, `480px`, `768px`, `1024px`, and `1440px`, plus `200%` root text zoom at `390px` with zero horizontal overflow.
- **Reduced Motion:** `MotionConfig reducedMotion="user"` and a CSS `@media (prefers-reduced-motion: reduce)` rule disable non-essential transitions and animations automatically.

---

## 6. Verification Pyramid

| Layer | Tool | Command | Scope |
| :--- | :--- | :--- | :--- |
| Static Lint | ESLint 9 + `typescript-eslint` | `npm run lint` | React hooks, Fast Refresh, TypeScript lint hygiene |
| Type Safety | TypeScript 5.8 (`tsc -b`) | `npm run typecheck` | App + Node Vite/Playwright configs |
| Studio Types | TypeScript 5.8 (`cms/`) | `npm run cms:typecheck` | Isolated Sanity Studio schemas & desk config |
| Unit & Component | Vitest 5 + Testing Library | `npm test` | Zod schemas, GROQ normalization, projections, contact draft, CMS error/loading states, ARIA tabs, routes |
| Production Bundle | Vite 7 | `npm run build` | Asset bundling, chunk sizes, Rollup tree-shaking |
| Browser E2E | Playwright 1.57 | `npm run test:e2e` | Real Chromium rendering, Light/Dark overflow, 200% zoom, keyboard flows, multi-route navigation, console errors |
