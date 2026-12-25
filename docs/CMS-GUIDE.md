# Sanity CMS Operations & Schema Sync Guide

`pacoel-portfolio` uses an isolated **Sanity Studio v6** workspace inside `cms/` so content updates can be published without redeploying the frontend, while local fallback defaults in `src/content/portfolio-defaults.ts` keep the site resilient when CMS variables are unset.

---

## 1. Document Schema Inventory

All schemas live in `cms/schemas/` and are registered in `cms/schemas/index.ts` and `cms/sanity.config.ts`.

| Schema Type | File | Mode | Key Fields |
| :--- | :--- | :--- | :--- |
| `siteSettings` | `cms/schemas/site-settings.ts` | Singleton (`_id == "siteSettings"`) | `displayName`, `role`, `location`, `availabilityStatus`, hero copy & CTAs, `profilePhoto` (with required `alt`), about/skills/projects/experience/philosophy/notes/contact copy, `contactEmail`, `socialLinks`, SEO metadata |
| `project` | `cms/schemas/project.ts` | Collection | `title`, unique `slug`, `featured`, `statusLabel`, `year`, `role`, `description`, `category`, `technologies`, `problemStatement`, `architectureSummary`, `keyDecisions[]`, `evidenceNotes[]`, `repositoryUrl`, `websiteUrl`, `adminPreviewUrl`, `cover` (with required `alt`), `order`, `visible` |
| `experience` | `cms/schemas/experience.ts` | Collection | `title`, `organization`, `kind` (`engineering` / `leadership` / `education`), `dateLabel`, `description`, `highlights[]`, `order`, `visible` |
| `skillGroup` | `cms/schemas/skill-group.ts` | Collection | `title`, `description`, `skills[]`, `order`, `visible` |
| `note` | `cms/schemas/note.ts` | Collection | `title`, unique `slug`, `summary`, `publishedAt` (`YYYY-MM-DD`), `topics[]`, `body[]`, `order`, `visible` |

---

## 2. Environment Configuration

### Public Portfolio Site (Root `.env.local`)

Only public, read-safe Sanity identifiers belong here. Never commit write tokens into `VITE_*` variables.

```sh
VITE_SANITY_PROJECT_ID=your_project_id
VITE_SANITY_DATASET=production
```

Requirements:
- The target dataset must allow public reads (standard for Sanity Free plan public datasets).
- Add your local origin (`http://localhost:8080`) and production domain to **Sanity Manage -> API -> CORS origins** without credentials required for public reads.

### Sanity Studio (`cms/.env.local`)

```sh
SANITY_STUDIO_PROJECT_ID=your_project_id
SANITY_STUDIO_DATASET=production
```

Start Studio locally:

```sh
npm --prefix cms install
npm run cms:dev
```

---

## 3. Five-File Schema Sync Protocol

Whenever you add, rename, or tighten a field in Sanity Studio, update all five locations in one pull request:

1. **Sanity Schema:** `cms/schemas/<document>.ts` (and register new types in `cms/schemas/index.ts` and `cms/sanity.config.ts`).
2. **Zod Validator:** `src/features/portfolio-content/content-types.ts`. Mark newly added fields optional or nullable so already-published Sanity documents continue parsing without runtime failures.
3. **GROQ Query:** `src/features/portfolio-content/portfolio-query.ts`. Explicitly project the field inside `portfolioQuery` and map image assets through `resolveImageUrl` when applicable.
4. **Local Fallback Defaults:** `src/content/portfolio-defaults.ts`. Keep fallback entries factual, free of em dashes (`U+2014`), and free of invented claims.
5. **Read-Model Projections & Tests:** `src/features/portfolio-content/projections.ts`, `projections.test.ts`, and `src/test/cms-schemas.test.ts`.

### Verification After Any Schema Edit

```sh
npm run cms:typecheck
npm run typecheck
npm test
```

---

## 4. Content Integrity Rules

- **No Em Dashes (`U+2014`):** Use commas, periods, colons, or parentheses in published copy.
- **Mandatory Image Alt Text:** Both Sanity Studio validation and Zod reject uploaded images that lack descriptive `alt` text.
- **Strict URL Schemes:** External links only accept `http://` or `https://` (`socialLinks` additionally allows `mailto:`).
- **Evidence-First Labels:** If a deployed preview requires authentication (such as an admin dashboard), link it under `adminPreviewUrl` so the UI automatically discloses `(sign-in required)`.
