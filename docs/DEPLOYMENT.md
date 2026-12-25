# Deployment Guide

`pacoel-portfolio` compiles to static HTML, CSS, JavaScript, WOFF2 fonts, and WebP assets in `dist/`. It can be hosted on Vercel, Netlify, Cloudflare Pages, or any static CDN that supports Single-Page Application (SPA) history fallback rewrites.

---

## 1. Build Settings

| Setting | Value |
| :--- | :--- |
| **Node.js Version** | `22.x` (matches `.github/workflows/ci.yml` `22.21.1`) |
| **Install Command** | `npm ci` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

---

## 2. Required SPA Rewrite Rules

Because routes such as `/projects`, `/projects/warkop-yareh`, `/notes`, and `/notes/strict-zod-boundaries-sanity-react` are handled client-side by React Router, your host must rewrite unmatched non-asset paths to `/index.html`.

### Vercel (`vercel.json`)

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Netlify (`public/_redirects` or `netlify.toml`)

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## 3. Environment Variables

### Public Site (Optional)

If you want live CMS updates instead of bundled fallback defaults, set both public variables in your host dashboard:

| Variable | Visibility | Purpose |
| :--- | :--- | :--- |
| `VITE_SANITY_PROJECT_ID` | Public | Sanity project identifier |
| `VITE_SANITY_DATASET` | Public | Public Sanity dataset name (e.g. `production`) |

Leave both unset if you want the site to run purely on `src/content/portfolio-defaults.ts` without network requests to Sanity.

### Sanity CORS Setup

When Sanity variables are enabled:
1. Open **Sanity Manage -> API -> CORS origins**.
2. Add your production URL (for example `https://pacoel.dev`) and preview domains.
3. Keep credentials disabled for public read-only requests.

---

## 4. Deploying Sanity Studio (`cms/`)

Sanity Studio is isolated in `cms/` and can be hosted separately via Sanity's managed hosting:

```sh
cd cms
npm ci
# Ensure SANITY_STUDIO_PROJECT_ID and SANITY_STUDIO_DATASET are configured
npx sanity deploy
```

---

## 5. Pre-Release Verification Checklist

Run every check locally before pushing a release tag or merging to `main`:

```sh
npm run check
npm run test:e2e
```

Confirm all items below:
- [ ] `npm run check` exits `0` (`eslint`, `tsc -b`, `vitest`, `vite build`, `cms:typecheck`).
- [ ] No Vite JavaScript chunk triggers the `> 500 kB` warning.
- [ ] `npm run test:e2e` passes in both Light and Dark modes across `320px` through `1440px` and `200%` text zoom.
- [ ] Zero em dashes (`U+2014`) exist in UI copy or metadata.
- [ ] Direct visits to `/projects/warkop-yareh`, `/notes`, and an unknown route (`/404-check`) work on the deployed domain without host-level 404 errors.
