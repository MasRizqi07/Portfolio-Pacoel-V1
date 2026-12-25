## Summary

Describe the problem solved or improvement delivered in 1 to 3 concise sentences.

## Changes

- [ ] Public site UI / routes (`src/`)
- [ ] Content defaults or read-model projections (`src/content/`, `src/features/portfolio-content/`)
- [ ] Sanity Studio schemas (`cms/schemas/`)
- [ ] Documentation (`README.md`, `DESIGN.md`, `docs/`)

## Verification Evidence

Paste exact command outcomes:

- [ ] `npm run check` (`lint`, `typecheck`, `vitest`, `vite build`, `cms:typecheck`) passes with exit `0`
- [ ] `npm run test:e2e` passes in Light and Dark modes with zero console errors
- [ ] Verified responsive layout across `320px`, `390px`, `768px`, `1024px`, and `1440px`
- [ ] Confirmed zero em dashes (`U+2014`) in UI copy and metadata
- [ ] Confirmed zero fabricated claims, metrics, or unverified portfolio entries
- [ ] Confirmed WCAG AA contrast (`>= 4.5:1` text, `>= 3:1` UI boundaries) for any color changes

## Screenshots (If UI Changed)

Attach Light Mode and Dark Mode renders (desktop and mobile) if visual layout or tokens were modified.
