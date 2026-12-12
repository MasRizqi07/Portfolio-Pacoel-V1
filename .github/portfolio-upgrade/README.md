# Portfolio CMS and Deployment Setup

This repository now has a public React site and an isolated Sanity Studio package. No Sanity project, dataset, account, hosting account, or deployment was created during implementation.

## Free-tier and content boundary

- Use the Sanity Free plan only. Its current plan information lists public datasets only and administrator/viewer roles; the Editor role is not included. The portfolio owner must use an administrator account to edit and publish.
- Every published document and media asset in the configured dataset is publicly readable. Do not store private, credential, visitor, or unpublished business information in the portfolio dataset.
- Check the current quotas and billing controls in Sanity Manage before setup. Stop and request approval if the project needs a paid plan, paid add-on, or usage beyond the Free plan. Do not enable an upgrade or overage.
- Draft review happens in the authenticated Studio. The public website uses Sanity's published perspective and never receives a write token.
- Reference: [Sanity plans and quotas](https://www.sanity.io/pricing).

## Owner setup, when authorized

1. Create or select an owner-controlled Sanity project and a **public** dataset in Sanity Manage. Do not put a project ID into source control.
2. Copy `.env.example` to `.env.local` and set `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET` to the values shown in Sanity Manage.
3. Copy `cms/.env.example` to `cms/.env.local` and set `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` to the same project and public dataset.
4. Install each package boundary and run the local services:

   ```powershell
   npm ci
   npm --prefix cms ci
   npm run dev
   npm run cms:dev
   ```

5. Sign in through Sanity's provider authentication as the project administrator. Create the fixed `siteSettings` document and verify its required fields before publishing.
6. Add verified project, experience, and skill-group documents. Use the built-in Studio preview to review drafts; publish only content intended to be public.
7. Test a published content update, unpublish it, and confirm the public site uses only published documents. Do not use a production dataset for test content.

When identifiers are not configured, the site intentionally renders its reviewed local content. When a configured request fails, it keeps that content visible and announces that the latest content could not be loaded.

## Dependency audit status

- The public site dependency graph currently reports **0 vulnerabilities**.
- The isolated Studio graph reports **18 unresolved transitive advisories** (13 moderate, 5 high), including Sanity CLI chains involving `js-yaml`, `smol-toml`, `tar`, `skills`, and `minimatch`.
- `npm audit fix --prefix cms` does not resolve these advisories without a forced Sanity downgrade. The suggested Sanity `6.1.0` downgrade was evaluated and increased the finding count, so it was not retained. Do not use `npm audit fix --force`; recheck for an upstream patched Sanity release before Studio installation or publication.

## Local checks

```powershell
npm run check
npm run test:e2e
```

The Studio typecheck does not need live identifiers. `npm run cms:build` and live sign-in/publish checks require owner-provided values; those checks have not been performed.

## Host-neutral deployment preparation

Before any publishing is authorized:

1. Select the static site host and Studio host; configure their build commands from clean lockfile installs.
2. Set only the public Sanity project ID and public dataset for the site build. Keep the Studio's identifiers in its own build environment. Do not add a Sanity write token to either client bundle.
3. Verify that every published document, image, link, email address, and claim is approved for public access.
4. Confirm the Sanity Free plan still meets usage needs and that no paid features or automatic upgrades are enabled.
5. Add a verified production domain before setting a canonical URL, absolute sitemap URL, or host-specific robots rule.
6. Run the six viewport, keyboard, reduced-motion, contact, published-content, and CMS-failure smoke checks against the candidate deployment.
7. Document the previous static build and content revision for rollback; verify rollback restores both the prior site artifact and prior published content.

No hosting provider or production domain is selected. This checklist is preparation only; it does not authorize provisioning or deployment.
