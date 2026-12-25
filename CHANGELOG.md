# Changelog

All notable changes to `pacoel-portfolio` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [1.0.0] - 2026-12-25

### Added
- **Canonical Design & Governance Docs:** Added `DESIGN.md` (Technical Editorial Monograph system with verified Light & Dark WCAG AA+ color contrast), `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/CMS-GUIDE.md`, `docs/DEPLOYMENT.md`, `cms/README.md`, `CONTRIBUTING.md`, `SECURITY.md`, GitHub issue/PR templates, and two project-local skills under `.agents/skills/`.
- **Dual-Theme System:** Implemented `ThemeProvider` (`src/lib/theme.tsx`) with `localStorage` persistence, `prefers-color-scheme` support, and an inline anti-FOUC bootstrap script in `index.html`.
- **Multi-Route Architecture:** Added lazy-loaded `/projects`, `/projects/:slug`, `/notes`, `/notes/:slug`, and a styled `*` 404 recovery page inside shared `SiteLayout`.
- **Read-Model Projection Layer:** Added `src/features/portfolio-content/projections.ts` and unit tests (`projections.test.ts`) for featured project selection, category/technology/search filtering, skill-to-project cross-referencing, and deterministic reading time calculation.
- **Interactive Controls & Accessibility:**
  - `Ctrl/Cmd + K` Command Palette (`CommandPalette.tsx`) with keyboard navigation, Escape dismissal, and modal focus trap (`src/lib/focus-trap.ts`).
  - Manual Portrait Dossier switcher with WebP assets and accessible Lightbox viewer (`HeroSection.tsx`).
  - Roving keyboard ARIA tabs (`ArrowLeft`, `ArrowRight`, `Home`, `End`) on `TechStackSection.tsx`.
  - Synchronized desktop section index rail (`SectionRail.tsx`).
  - One-click email copy and per-field inline validation errors in `ContactSection.tsx`.
  - Visible CMS loading banner and actionable `"Retry sync"` control in `SiteLayout.tsx`.
- **Sanity Studio Extensions:** Added `note` schema (`cms/schemas/note.ts`), enriched `project`, `experience`, and `siteSettings` schemas with backward-compatible optional fields, and registered Engineering Notes in `cms/sanity.config.ts`.
- **SEO & E2E Coverage:** Added `public/sitemap.xml`, expanded Vitest suite to 29 tests across 7 files, and expanded Playwright E2E tests across Light/Dark modes, 6 viewports (`320px` to `1440px`), and `200%` text zoom.

### Changed
- Replaced the fixed-1440px `OrbitHero` component and Lovable dark-only scaffold with a responsive Technical Editorial Monograph layout using self-hosted `@fontsource/instrument-serif`, `@fontsource/plus-jakarta-sans`, and `@fontsource/ibm-plex-mono`.
- Rewrote all portfolio copy to remove em dashes (`U+2014`), buzzwords, fake placeholders, and inaccurate timeline dates (corrected Informatics Engineering enrollment to ITATS 2025 and added verified HMIF ITATS Kabinet Asakusa 2026-2027 and GDGoC ITATS / ISC roles).
- Optimized portrait gallery media from ~1.45 MB JPGs down to lightweight WebP assets (`profile-night-hero.webp` at ~28 KB).
- Added Vite `manualChunks` splitting (`react-vendor`, `motion`, `query`), reducing the main app JS chunk from `512.63 kB` to `80.68 kB` and eliminating Vite's `> 500 kB` chunk warning.
- Switched Playwright E2E server port to `4173 --strictPort` with optional `PLAYWRIGHT_CHANNEL` override.

### Removed
- Removed 50 unused Lovable/shadcn/orbit files under `src/components/ui/`, unused hooks (`use-mobile.tsx`, `use-toast.ts`), `NavLink.tsx`, `components.json`, `lovable-tagger`, 122 unused npm packages, duplicate `bun.lock`/`bun.lockb` lockfiles, dead `.lanyard-cord`/`.portrait-card` CSS, and legacy `.github/portfolio-upgrade/` + `.azure/` artifacts.

### Security
- Resolved `parse5` high-severity transitive dependency advisory (`npm audit`: `0 vulnerabilities`).
