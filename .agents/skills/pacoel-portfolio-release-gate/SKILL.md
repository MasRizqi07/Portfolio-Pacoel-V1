---
name: pacoel-portfolio-release-gate
description: Execute the complete quality, responsive accessibility, dual-theme contrast, bundle budget, and Anti-Slop Delivery Gate verification for pacoel-portfolio.
---

# Pacoel Portfolio Release Gate

Use this skill before merging PRs or shipping visual, routing, or content updates to `pacoel-portfolio`.

## Verification Sequence

1. **Design and Anti-Slop Contract:** Confirm `DESIGN.md` tokens match `src/index.css`, zero em dashes (`U+2014`) exist in `index.html` or `src/content/`, and zero fabricated claims were added.
2. **Static, Unit, Build, and Studio Checks:**
   ```sh
   npm run check
   ```
   Confirm exit code `0` and confirm no Vite JS chunk exceeds `500 kB`.
3. **Browser Acceptance Suite (Light & Dark, 320px to 1440px):**
   ```sh
   npm run test:e2e
   ```
   Verify zero horizontal overflow, keyboard navigation (`Tab`, `Ctrl+K`, `Escape`), theme toggle persistence, route navigation (`/`, `/projects`, `/projects/:slug`, `/notes`, `/notes/:slug`, `404`), and zero console errors.
4. **Contrast Audit:** Run `contrast-check.py` on any newly introduced color tokens in both `:root` (Light) and `.dark` (Dark) modes (`>= 4.5:1` normal text, `>= 3:1` large text and UI borders).
5. **Delivery Report:** Output the Anti-Slop 4-Block PASS/FAIL report backed by recorded command outputs and click-through evidence.
