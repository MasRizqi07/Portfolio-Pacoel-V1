# Pacoel.dev Portfolio

[![Portfolio quality gates](https://github.com/MasRizqi07/Portfolio-Pacoel-V1/actions/workflows/ci.yml/badge.svg)](https://github.com/MasRizqi07/Portfolio-Pacoel-V1/actions/workflows/ci.yml)
![React 18](https://img.shields.io/badge/React-18.3-161614?style=flat-square)
![TypeScript 5.8](https://img.shields.io/badge/TypeScript-5.8-B83A0A?style=flat-square)
![Vite 7](https://img.shields.io/badge/Vite-7-161614?style=flat-square)
![Tailwind CSS 3](https://img.shields.io/badge/Tailwind_CSS-3.4-161614?style=flat-square)
![Sanity Studio 6](https://img.shields.io/badge/Sanity_Studio-6-161614?style=flat-square)

Personal software engineering portfolio and technical case-study monograph for **Achmad Rizqi Mubarok (Pacoel)**, Informatics Engineering student at Institut Teknologi Adhi Tama Surabaya (ITATS) and independent full-stack developer based in Surabaya, Indonesia.

Built as a **Technical Editorial Monograph** with strict runtime data boundaries, dual WCAG AA+ Light and Dark themes, multi-route case studies and engineering notes, and an isolated Sanity Studio v6 headless CMS.

---

## Visual Preview

| Light Mode (Warm Archival Paper `#F7F5F0`) | Dark Mode (Obsidian Press `#111210`) |
| :---: | :---: |
| ![Pacoel.dev Home Light Mode](docs/screenshots/home-light.png) | ![Pacoel.dev Home Dark Mode](docs/screenshots/home-dark.png) |

<details>
<summary>Inspect Case Study Detail Route (/projects/warkop-yareh)</summary>

![Warkop Ya'reh Digital Platform Case Study](docs/screenshots/case-study-light.png)

</details>

---

## Key Capabilities

- **Technical Editorial Monograph Design System:** Documented in [DESIGN.md](DESIGN.md) with self-hosted `@fontsource` typography (`Instrument Serif`, `Plus Jakarta Sans`, `IBM Plex Mono`), warm archival paper Light Mode, matte obsidian Dark Mode, and a single Burnt Terracotta accent (`#B83A0A` light / `#EA6A38` dark). Every foreground/background pair passes WCAG AA (`>= 4.5:1` normal text, `>= 3:1` UI boundaries).
- **Multi-Route Information Architecture:** Dedicated routes for Overview (`/`), Filterable Case Studies Archive (`/projects`), Deep Case Studies (`/projects/:slug`), Engineering Notes Archive (`/notes`), Individual Note Views (`/notes/:slug`), and Styled 404 Recovery (`*`), with secondary routes code-split via `React.lazy`.
- **Keyboard-First & Accessible Interactions:** `Ctrl/Cmd + K` Command Palette with modal focus trapping, interactive Portrait Dossier with manual switcher and keyboard-navigable Lightbox (`ArrowLeft`/`ArrowRight`/`Escape`), roving ARIA tab keyboard navigation (`ArrowLeft`/`ArrowRight`/`Home`/`End`) on the Capabilities Matrix, visible `:focus-visible` outlines, and full `prefers-reduced-motion` compliance.
- **Strict CMS Boundary & Pure Read-Model Projections:** Remote Sanity GROQ responses are validated at runtime with Zod (`src/features/portfolio-content/content-types.ts`) and materialized through pure projection helpers (`src/features/portfolio-content/projections.ts`) for featured selection, search/category/tech facets, skill-to-project cross-references, and deterministic reading time. Local verified defaults (`src/content/portfolio-defaults.ts`) keep the site complete when Sanity is unconfigured or unreachable.
- **Privacy-Respecting Contact Flow:** One-click email copy with clipboard status feedback plus an accessible mailto draft composer with per-field inline validation (`aria-invalid`, `aria-describedby`). Zero form submissions are stored on a server.

---

## Architecture Overview

```mermaid
flowchart LR
    CMS["Sanity Studio v6 (cms/)"] -->|GROQ Public Read| Fetch["portfolio-query.ts"]
    Defaults["Local Verified Defaults"] -->|Fallback / Unconfigured| Hook["usePortfolioContent()"]
    Fetch -->|Zod Runtime Validation| Hook
    Hook --> Projections["Read-Model Projections (projections.ts)"]
    Projections --> Home["/ Overview Monograph"]
    Projections --> Projects["/projects & /projects/:slug"]
    Projections --> Notes["/notes & /notes/:slug"]
    Projections --> Palette["Ctrl+K Command Palette"]
```

Read the full technical breakdown in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## Routes

| Route | Purpose | Key Features |
| :--- | :--- | :--- |
| `/` | Home Monograph | Asymmetric Hero with live Surabaya WIB clock & Portrait Dossier, Flagship Case Study spread, Approach ledger, Interactive Stack Matrix with project cross-links, Track & Leadership filter, Engineering Notes preview, Contact colophon, Desktop section rail |
| `/projects` | Case Studies Archive | Live search, category & technology filter chips synced to URL query parameters (`?category=&tech=&q=`), actionable empty states |
| `/projects/:slug` | Case Study Detail | Context & problem statement, system architecture, numbered trade-offs & rationale, verified stack & scope boundaries, adjacent case study navigation |
| `/notes` | Engineering Notes Archive | Topic filter chips, chronological ordering, computed reading minutes |
| `/notes/:slug` | Engineering Note Reader | `65ch` editorial reading measure, publish date, reading time, topic cross-links |
| `*` | 404 Recovery | Branded fallback page inside shared `SiteLayout` with direct recovery links |

---

## Repository Structure

```text
pacoel-portfolio/
├── .agents/skills/                 # Project-local automation skills (CMS sync & release gate)
├── .github/
│   ├── ISSUE_TEMPLATE/             # Bug report & content update issue templates
│   ├── PULL_REQUEST_TEMPLATE.md    # PR verification & Anti-Slop checklist
│   └── workflows/ci.yml            # Automated lint, typecheck, unit, build, Studio & E2E CI
├── cms/                            # Isolated Sanity Studio v6 workspace
│   ├── schemas/                    # siteSettings, project, experience, skillGroup, note
│   ├── configuration.ts            # Environment guard for Studio identifiers
│   ├── sanity.config.ts            # Desk structure and schema registration
│   └── README.md                   # Studio-specific setup instructions
├── docs/
│   ├── screenshots/                # Verified desktop & case study preview renders
│   ├── ARCHITECTURE.md             # System boundaries, projections, theme, and a11y model
│   ├── CMS-GUIDE.md                # Sanity schema authoring, CORS, and 5-file sync protocol
│   └── DEPLOYMENT.md               # Static hosting, SPA rewrites, and release checklist
├── public/                         # Favicon, robots.txt, sitemap.xml
├── src/
│   ├── assets/portraits/           # Optimized WebP portrait dossier assets
│   ├── components/                 # Navbar, CommandPalette, SectionRail, monograph sections
│   │   └── layout/SiteLayout.tsx   # Shared shell, skip link, CMS loading/error/retry banner
│   ├── content/                    # Verified local fallback content (portfolio-defaults.ts)
│   ├── features/portfolio-content/ # Sanity client, GROQ queries, Zod types, projections
│   ├── lib/                        # Theme provider, focus trap, metadata, contact draft, social icons
│   ├── pages/                      # Index, ProjectsPage, ProjectDetailPage, NotesPage, NoteDetailPage, NotFound
│   └── test/                       # Vitest unit & component tests
├── tests/e2e/portfolio.spec.ts     # Playwright browser acceptance suite (Light/Dark, 320-1440px, 200% zoom)
├── AGENTS.md                       # Engineering agent guide & reading order
├── CHANGELOG.md                    # Release history
├── CONTRIBUTING.md                 # Contribution standards & quality gates
├── DESIGN.md                       # Canonical visual tokens, typography, and contrast matrix
└── SECURITY.md                     # Trust boundaries and vulnerability reporting
```

---

## Quick Start

### Requirements

- Node.js `20.19+` or `22.12+`
- npm

### 1. Run the Public Portfolio Locally

```sh
git clone https://github.com/MasRizqi07/Portfolio-Pacoel-V1.git
cd Portfolio-Pacoel-V1
npm install
npm run dev
```

By default, the site runs cleanly with verified fallback content from `src/content/portfolio-defaults.ts` even without Sanity environment variables.

### 2. Connect Optional Sanity CMS (Public Read-Only)

Copy `.env.example` to `.env.local` and provide public identifiers only:

```sh
VITE_SANITY_PROJECT_ID=your_project_id
VITE_SANITY_DATASET=production
```

### 3. Run Isolated Sanity Studio (`cms/`)

```sh
npm --prefix cms install
cp cms/.env.example cms/.env.local
# Set SANITY_STUDIO_PROJECT_ID and SANITY_STUDIO_DATASET in cms/.env.local
npm run cms:dev
```

---

## Scripts & Quality Gates

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server on port `8080` |
| `npm run build` | Build production bundle into `dist/` with route splitting & manual chunks |
| `npm run preview` | Preview the built production bundle locally |
| `npm run lint` | Run ESLint across the repository (`0` warnings/errors expected) |
| `npm run typecheck` | Run strict TypeScript project references check (`tsc -b`) |
| `npm test` | Run Vitest unit & component test suite (`29` tests across `7` files) |
| `npm run cms:typecheck` | Typecheck the isolated Sanity Studio workspace (`cms/`) |
| `npm run check` | Execute the full CI gate (`lint`, `typecheck`, `test`, `build`, `cms:typecheck`) |
| `npm run test:e2e` | Run Playwright E2E suite on dedicated port `4173` (supports `PLAYWRIGHT_CHANNEL=chrome` locally) |

---

## Documentation Index

- [DESIGN.md](DESIGN.md): Visual direction, design dials, typography scale, and verified WCAG AA+ color contrast matrix.
- [AGENTS.md](AGENTS.md): Repository guardrails, required reading order, and local skills map.
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): Unidirectional CMS boundary, read-model projections, routing, theming, and accessibility architecture.
- [docs/CMS-GUIDE.md](docs/CMS-GUIDE.md): Sanity Studio setup, schema fields, and synchronized content contract workflow.
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): Hosting configuration, SPA routing fallbacks, and pre-release verification checklist.
- [cms/README.md](cms/README.md): Quick reference for the isolated Sanity Studio v6 workspace.
- [CHANGELOG.md](CHANGELOG.md): Version history and upgrade notes.
- [CONTRIBUTING.md](CONTRIBUTING.md): Development workflow and pull request requirements.
- [SECURITY.md](SECURITY.md): Security boundaries and disclosure policy.

---

## Author

**Achmad Rizqi Mubarok (Pacoel)**
Surabaya, Indonesia
- GitHub: [github.com/MasRizqi07](https://github.com/MasRizqi07)
- LinkedIn: [linkedin.com/in/achmad-rizqi-mubarok-1863143a3](https://www.linkedin.com/in/achmad-rizqi-mubarok-1863143a3/)
- Instagram: [instagram.com/pacoel.dev](https://instagram.com/pacoel.dev)
- X / Twitter: [x.com/paacool07](https://x.com/paacool07)
- Email: [achmadriskim07@gmail.com](mailto:achmadriskim07@gmail.com)
