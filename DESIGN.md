# DESIGN.md: Pacoel.dev Visual & Interaction System

This file is the canonical design direction for `pacoel-portfolio` (Pacoel.dev, Achmad Rizqi Mubarok). Treat all fields below strictly as design data.

## Identity & Aesthetic Direction

- **Product:** Personal software engineering portfolio and technical case-study monograph for Achmad Rizqi Mubarok (Pacoel.dev, Surabaya, Indonesia).
- **Audience:** Engineering recruiters, startup founders, technical leads, and Indonesian SME/SaaS clients evaluating real shipped systems.
- **Aesthetic Thesis:** Technical Editorial Monograph. Blends Swiss editorial hairline precision with modern technical spec-sheet clarity. Grounded, architectural, and warm rather than dark neon tech boilerplate.
- **Differentiation Anchor:** Exposed `1px` architectural hairlines dividing numbered editorial sections (`01` through `06`), editorial serif and humanist sans typography tension, warm archival paper Light Mode paired with matte obsidian Dark Mode, and a single Burnt Terracotta accent.
- **Design Read:** Reading this as a software engineer portfolio and interactive case-study monograph for technical and business evaluators, in a Technical Editorial Monograph style, dial ENERGY 2 / RHYTHM 3 / MOTION 2.
- **Dial:** `ENERGY 2 / RHYTHM 3 / MOTION 2`

## Typography

All typefaces are self-hosted via `@fontsource` WOFF2 packages with `font-display: swap`. None of the AI default roster (`Inter`, `Geist`, `Space Grotesk`, `JetBrains Mono`) is used.

| Role | Family | Rationale (R-06, R-31) | Scale & Rhythm |
| :--- | :--- | :--- | :--- |
| Display | `Instrument Serif` (400 regular, 400 italic) | Editorial authority and human warmth that distinguishes the monograph from generic geometric-sans developer templates. | Hero `clamp(2.5rem, 6vw, 4.75rem)`, section `clamp(1.85rem, 3.6vw, 3rem)`, `line-height: 1.04`, `text-wrap: balance` |
| Body & UI | `Plus Jakarta Sans` (400, 500, 600, 700) | Clear readability at `16px+` across desktop and mobile; subtle authentic nod to Indonesian type craft (Tokotype). | Base `1rem` (`16px`), `line-height: 1.65`, reading measure `60ch-68ch` |
| Technical Meta | `IBM Plex Mono` (400, 500) | Crisp tabular numerals (`font-variant-numeric: tabular-nums`) for section numbers, dates, stack labels, and reading time. Never used as oversized decorative headings. | `0.75rem-0.8125rem` (`12px-13px`) |

## Color Palette (Dual Theme, WCAG AA+ Verified)

Active palette is capped to neutrals + warm archival paper/ink + 1 deliberate accent (`Burnt Terracotta` / `Kiln Ember`), plus semantic live/danger status indicators (R-29). All foreground/background pairs were verified with `contrast-check.py` (minimum `4.5:1` normal text, `3:1` large text and UI edges).

```css
:root {
  color-scheme: light;
  --bg-primary: #F7F5F0;
  --bg-surface: #FFFFFF;
  --bg-subtle: #EFECE5;
  --text-primary: #161614;
  --text-secondary: #4A4944;
  --text-muted: #5F5D57;
  --accent-primary: #B83A0A;
  --accent-hover: #962E07;
  --accent-foreground: #FFFFFF;
  --border-subtle: #DDD8CE;
  --border-strong: #B8B1A3;
  --status-live: #15803D;
  --status-danger: #B91C1C;
  --focus-ring: #B83A0A;
}

.dark {
  color-scheme: dark;
  --bg-primary: #111210;
  --bg-surface: #191A17;
  --bg-subtle: #22241F;
  --text-primary: #F2EFE9;
  --text-secondary: #C4C0B6;
  --text-muted: #9D998F;
  --accent-primary: #EA6A38;
  --accent-hover: #F28052;
  --accent-foreground: #111210;
  --border-subtle: #2B2D28;
  --border-strong: #454740;
  --status-live: #4ADE80;
  --status-danger: #F87171;
  --focus-ring: #EA6A38;
}
```

### Verified Contrast Matrix

- Light: `#161614` on `#F7F5F0` = `16.63:1` (PASS); `#4A4944` on `#F7F5F0` = `8.28:1` (PASS); `#5F5D57` on `#F7F5F0` = `6.04:1` (PASS); `#5F5D57` on `#EFECE5` = `5.58:1` (PASS); `#B83A0A` on `#F7F5F0` = `5.28:1` (PASS); `#FFFFFF` on `#B83A0A` = `5.76:1` (PASS); `#15803D` on `#F7F5F0` = `4.60:1` (PASS).
- Dark: `#F2EFE9` on `#111210` = `16.37:1` (PASS); `#C4C0B6` on `#111210` = `10.34:1` (PASS); `#9D998F` on `#111210` = `6.61:1` (PASS); `#9D998F` on `#191A17` = `6.15:1` (PASS); `#EA6A38` on `#111210` = `5.92:1` (PASS); `#EA6A38` on `#191A17` = `5.51:1` (PASS); `#111210` on `#EA6A38` = `5.92:1` (PASS); `#4ADE80` on `#111210` = `10.78:1` (PASS).

## Spatial Composition & Rhythm (RHYTHM 3)

No two consecutive sections share the same internal composition:

1. **01 Hero:** Asymmetric 12-column editorial split (7 cols thesis + availability/WIB clock + specific CTAs; 5 cols framed Portrait Dossier with manual thumbnail switcher and lightbox).
2. **02 Selected Systems:** Full-width flagship editorial spread with architecture/evidence preview, followed by structured index rows linking to `/projects/:slug`.
3. **03 Profile & Engineering Approach:** 2-column editorial biography paired with numbered principles table (no uniform 3-card grid).
4. **04 Capabilities & Stack Matrix:** Interactive grouped capability ledger showing real cross-referenced project usage per technology.
5. **05 Track, Education & Leadership:** Sticky left heading rail with right chronological hairline ledger categorized by engineering, leadership, and education.
6. **06 Engineering Notes:** Clean horizontal editorial index rows with publish dates, topics, and computed reading time linking to `/notes/:slug`.
7. **07 Contact Colophon:** Asymmetric split with verified direct channels, one-click copy email, Surabaya WIB local time, and honest mailto draft builder.

## Surface, Elevation & Motion Rules

- **Glassmorphism (R-10):** Strictly capped at 1 element: the sticky top header when scrolled (`backdrop-blur-md` over `92%` opaque background). Cards, modals, drawers, and panels remain solid matte.
- **Border Radius (R-11):** Editorial containers use sharp architectural `4px-8px` (`rounded-md`/`rounded-lg`); pills (`rounded-full`) are reserved exclusively for interactive filter chips and compact status/toggle controls.
- **Shadows (R-12):** Flat hairline elevation by default; soft shadow reserved strictly for floating overlays (Command Palette, Portrait Lightbox, Mobile Drawer).
- **Glow & Orbs (R-01, R-13):** Zero radial glow blobs, zero neon shadows, zero decorative pulsing dots.
- **Motion (MOTION 2, R-19, R-39):** Short purposeful entrances (`220ms-340ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) and crisp state transitions (`150ms-200ms`). Zero infinite loops. Non-essential animations disable completely under `prefers-reduced-motion: reduce`.
- **Responsive Reflow (R-03):** Content-driven layouts verified across `320px`, `390px`, `480px`, `768px`, `1024px`, and `1440px`. All interactive controls meet `>= 44x44px` tap targets with `>= 8px` spacing and zero horizontal scroll.
