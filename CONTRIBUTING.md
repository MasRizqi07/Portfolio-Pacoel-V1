# Contributing to Pacoel.dev Portfolio

Thank you for helping keep `pacoel-portfolio` accurate, accessible, and maintainable.

---

## 1. Before You Edit

Read these two files first:
1. [DESIGN.md](DESIGN.md): Visual tokens, typography scale, contrast matrix, and section rhythm.
2. [AGENTS.md](AGENTS.md): Repository guardrails, schema sync rules, and verification commands.

---

## 2. Engineering & Content Standards

- **Zero Fabricated Content:** Never add invented projects, unverified metrics, fictional testimonials, or unconfirmed dates. Every entry must reflect verifiable work.
- **Copywriting Hygiene:** Never use em dashes (`U+2014`) in UI copy, metadata, or prose. Avoid marketing buzzwords and generic placeholder person names (use `"Your name"` / `"you@domain.com"`).
- **Dual-Theme WCAG AA Contrast:** Any color change must pass `>= 4.5:1` for normal text and `>= 3:1` for large text and interactive boundaries in both Light (`:root`) and Dark (`.dark`) themes.
- **No Invalid Hex Opacity Modifiers:** Semantic colors in `tailwind.config.ts` map to hex CSS variables (`var(--bg-surface)`). Do not apply Tailwind `/opacity` modifiers (such as `bg-surface/95`) to those tokens; use solid tokens or CSS `color-mix()`.
- **CMS Schema Synchronization:** If you modify `cms/schemas/`, mirror changes across `content-types.ts`, `portfolio-query.ts`, `portfolio-defaults.ts`, and `projections.ts`. See [docs/CMS-GUIDE.md](docs/CMS-GUIDE.md).
- **Accessible by Default:** Every control requires a visible label or `aria-label`, `>= 44x44px` touch target on mobile, visible `:focus-visible` ring, keyboard operation, and `prefers-reduced-motion` support.

---

## 3. Local Workflow

1. Create a focused branch from `main` (e.g. `feat/add-case-study` or `fix/mobile-nav-focus`).
2. Keep commits small and scoped to one logical change.
3. Run all verification gates before opening a pull request:
   ```sh
   npm run check
   npm run test:e2e
   ```
   *(On local Windows machines with Chrome installed, you may run `$env:PLAYWRIGHT_CHANNEL="chrome"; npm run test:e2e`.)*
4. Complete every checkbox in `.github/PULL_REQUEST_TEMPLATE.md`.
