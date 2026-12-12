# Implementation Plan: Portfolio CMS and Production-Readiness Upgrade

**Date**: 2026-12-12 | **Spec**: `./spec.md`

## Summary

Add a managed Sanity Studio for portfolio content, a public read-only content adapter for the existing static React site, and production-readiness improvements without introducing a custom API, database, contact-message storage, paid service use, or public deployment. The CMS manages profile/about, projects, experience, skill groups, and site/contact settings. The verified Warkop Ya'reh repository is the sole initial featured project; its admin preview link is labeled as access-controlled. Local baseline content keeps the site usable before the owner configures a Sanity project.

## Technical Context

**Language/Version**: TypeScript `^5.8.3`; browser target ES2020; React `^18.3.1`; Vite `^7.1.7` (retain Vite 7 compatibility with the current React SWC plugin).  
**Primary Dependencies**: Existing React, Vite, Tailwind, Framer Motion, TanStack Query, and Zod. Add only the approved Sanity Studio/CLI, Sanity client, and Sanity image URL packages after checking current compatible releases.  
**Storage**: Sanity-hosted public content in a user-owned free-tier project; no local relational database. Public site uses a read-only published-content query. Studio runs in an isolated `cms/` package because the current Vite app is React 18 while the current Sanity Studio release requires React 19.  
**Testing**: ESLint, strict TypeScript, Vitest/Testing Library, existing Playwright tooling, and browser viewport/accessibility checks.  
**Target Platform**: Static browser SPA plus separately buildable Sanity Studio. Hosting provider remains undecided; no account or deployment operation is in scope.  
**Performance Goals**: Production mobile Lighthouse Performance, Accessibility, and SEO scores >=90 under a documented repeatable run; no page-level horizontal overflow at the six spec viewports.  
**Constraints**: No secret in public bundle; no CMS write token in client; published CMS documents only; public dataset and administrator authoring only on the free tier; preserve mailto contact behavior; never invent public facts; do not publish or provision infrastructure. CMS project ID/dataset and final hosting domain are supplied by the owner at setup time.

## Constitution Check

No repository `constitution.md` was found. Apply the user-approved engineering constraints:

- **Root-cause fixes / no suppression hacks**: PASS — strict typing and explicit loading, empty, and error states; no lint/type suppression or `any`.
- **Zero regression / local consistency**: PASS — retain React/Vite SPA, route contracts, existing visual design, and contact mailto fallback.
- **Dependency guardrail**: PASS — dependency installation is explicitly approved for CMS; keep the React 19 Studio in its own package, add only required Sanity client/image dependencies to the React 18 app, record versions, and avoid paid add-ons.
- **Complete, usable code**: PASS — CMS schemas, typed content contract, fallback data, and documented setup are planned as working implementations, not stubs.
- **Destructive action boundary**: PASS — no database migrations/deletions, public route removal, account provisioning, or deployment.
- **External data and privacy**: PASS — no visitor contact persistence, public writes, or fabricated project records.

## Applied Guidelines

- **Antigravity UI & Motion Design Expert**: preserve spatial/glass visual language, use modest stagger/hover transitions, avoid continuous expensive effects, and honor reduced-motion preferences.
- **Technology migration guidelines**: no Vite/React-to-other-framework migration is requested; the available guideline lookup surfaced no applicable framework-conversion rule. Keep the existing stack and Vite 7 peer compatibility.
- **Sanity integration**: use published-only public reads from a public dataset, administrator-authenticated Studio authoring, schema validation, and no browser write token. Isolate the React 19 Studio from the React 18 SPA. Free-tier limits and provider-specific options remain behind documented environment configuration.

## Implementation Steps

### Step 1: [Cross-cutting] Establish a safe baseline and content boundary
- **Requirements**: REQ-001, REQ-006, REQ-007, REQ-013, REQ-014
- **Design inputs**: `artifacts/project-structure.md`, `artifacts/tech-stack.md`, `artifacts/unit_graph.yaml`, `artifacts/architecture_index.md`
- **Description**: Record baseline build/test/audit results; establish a validated Warkop Ya'reh project record from its public repository; remove generic example cards as public claims; define missing CMS configuration as an explicit setup prerequisite, not a fabricated project ID.
- **Plan items**:
  - **1.1** Capture baseline evidence and prepare only verified local project content (REQ-001, REQ-006, REQ-007, REQ-013).
  - **1.2** Define safe, secret-free CMS and Studio configuration names (REQ-005, REQ-014).

### Step 2: [Cross-cutting] Build CMS content and configuration foundation
- **Requirements**: REQ-002, REQ-003, REQ-004, REQ-005, REQ-008, REQ-009
- **Design inputs**: `spec.md` entity definitions; `artifacts/shared_modules.yaml`; Sanity public-content/auth boundary in this plan
- **Description**: Add only necessary Sanity packages; isolate the React 19 Studio from the React 18 SPA; define project, experience, skill-group, and site-settings schemas; enforce required fields, URL rules, image alt text, ordering, and published/draft separation; add environment validation and a public read-only content adapter.
- **Plan items**:
  - **2.1** Establish strict content types, schemas, isolated Studio configuration, and validation rules (REQ-002, REQ-003, REQ-004, REQ-005).
  - **2.2** Add a read-only published-content client, query, image handling, and explicit absent/empty/failure states (REQ-003, REQ-005, REQ-008, REQ-009).

### Step 3: [US1] Deliver owner content authoring (Priority: P1)
- **Requirements**: REQ-002, REQ-003, REQ-004, REQ-005
- **Design inputs**: `spec.md` user story 1; `artifacts/units/portfolio-home/bindings.yaml`; `artifacts/shared_modules.yaml`
- **Description**: Build the Sanity Studio with role-based provider login, editorial schemas, ordering/visibility controls, and preview of drafts. The user must supply the Sanity project ID and dataset to run it; this work does not create an account or publish Studio.
- **Plan item**:
  - **3.1** Deliver authenticated draft, preview, publish, and unpublish authoring workflows (REQ-002, REQ-003, REQ-004, REQ-005).

### Step 4: [US2] Integrate published CMS content into the portfolio (Priority: P1)
- **Requirements**: REQ-001, REQ-002, REQ-003, REQ-008, REQ-009
- **Design inputs**: `spec.md` user story 2; `artifacts/units/portfolio-home/behavior.yaml`; `artifacts/units/portfolio-home/bindings.yaml`
- **Description**: Replace inline section data with typed content props and a single published-content read model; retain a reviewed local baseline when configuration is absent; display explicit loading, empty, and CMS-failure states; preserve stable existing page semantics and SEO metadata.
- **Plan item**:
  - **4.1** Render all selected published content with resilient local fallback and explicit states (REQ-001, REQ-002, REQ-003, REQ-008, REQ-009).

### Step 5: [US3] Publish the verified Warkop Ya'reh portfolio entry (Priority: P1)
- **Requirements**: REQ-006, REQ-007
- **Design inputs**: `spec.md` user story 3; user-confirmed repository/admin links; public Warkop Ya'reh README; `artifacts/units/portfolio-home/behavior.yaml`
- **Description**: Seed the local baseline and CMS bootstrap instructions with one accurate project record, technology summary, repository link, and an admin-preview link clearly marked as access-controlled. Do not copy private admin data or imply that the admin dashboard is publicly available.
- **Plan item**:
  - **5.1** Feature the single verified Warkop Ya'reh project and remove unverified sample claims (REQ-006, REQ-007).

### Step 6: [US4] Harden the contact journey (Priority: P2)
- **Requirements**: REQ-001, REQ-010, REQ-015
- **Design inputs**: `artifacts/units/portfolio-home/behavior.yaml`; existing mailto contract and form constraints in `spec.md`
- **Description**: Preserve direct email/social links; validate and encode contact form inputs; clarify that the browser opens an email draft and the site cannot confirm delivery; test that no visitor message reaches Sanity.
- **Plan item**:
  - **6.1** Keep the privacy-safe contact handoff and validate its boundaries (REQ-001, REQ-010, REQ-015).

### Step 7: [Cross-cutting] Verify accessibility, SEO, security, CI, and deploy readiness
- **Requirements**: REQ-005, REQ-011, REQ-012, REQ-013, REQ-014
- **Design inputs**: `spec.md` success criteria; `artifacts/tech-stack.md`; existing Playwright and Vitest configuration
- **Description**: Add focused browser, accessibility, reduced-motion, metadata, runtime configuration, and failure-mode checks; configure CI for lint/typecheck/test/build; document host-neutral deployment steps and a go-live checklist without publishing.
- **Plan items**:
  - **7.1** Verify semantic structure, keyboard operation, contrast, and reduced motion (REQ-011).
  - **7.2** Verify responsive layouts, external service failures, dependency security, and secret boundaries (REQ-005, REQ-011, REQ-015).
  - **7.3** Add accurate SEO/social/robots metadata without assuming a production domain (REQ-012).
  - **7.4** Run the quality gates in CI (REQ-013).
  - **7.5** Provide reproducible host-neutral deployment preparation (REQ-014).
  - **7.6** Verify privacy, error disclosure, and final user-visible acceptance conditions (REQ-008, REQ-009, REQ-015).

## Project Structure

```text
.github/portfolio-upgrade/
├── spec.md
├── requirements-checklist.md
├── plan.md
├── artifacts/
│   ├── architecture_index.md
│   ├── project-structure.md
│   ├── tech-stack.md
│   ├── unit_graph.yaml
│   ├── shared_modules.yaml
│   ├── wire_contracts.yaml
│   ├── cross_unit_state.yaml
│   └── units/{portfolio-home,not-found-page}/
src/
├── content/portfolio-defaults.ts
├── features/portfolio-content/
│   ├── content-types.ts
│   ├── sanity-client.ts
│   ├── portfolio-query.ts
│   └── use-portfolio-content.ts
├── components/sections/                 # Existing public sections remain reusable
└── test/
cms/
├── sanity.config.ts
├── sanity.cli.ts
└── schemas/
    ├── site-settings.ts
    ├── project.ts
    ├── experience.ts
    └── skill-group.ts
cms/
├── package.json
├── sanity.config.ts
├── sanity.cli.ts
├── configuration.ts
├── tsconfig.json
└── schemas/
    ├── site-settings.ts
    ├── project.ts
    ├── experience.ts
    ├── skill-group.ts
    └── shared.ts
.env.example
.github/workflows/ci.yml
```

The final source folder layout may follow the current feature/component naming pattern where moving an existing component would create churn without a direct benefit.

## Testing Strategy

- **appType**: SPA with an external managed content service and a separately built admin Studio.
- **Critical user journeys**:
  1. Owner saves a draft, previews, publishes, and unpublishes a project.
  2. Visitor opens the home page with configured published content.
  3. Visitor uses local baseline when CMS is unconfigured and sees an explicit failure state when CMS is unavailable.
  4. Visitor submits valid/invalid contact form data and receives no false delivery confirmation.
  5. Visitor uses navigation and project/contact links using keyboard and mobile viewport.
- **primaryValidationStack**: Vitest + Testing Library, ESLint, `tsc -b`, Vite production build, Playwright browser checks, browser accessibility audit tooling already available in the environment.
- **fallbackMatrix**:
  - `cms-tier`: configured Sanity free-tier project for live integration → deterministic mocked CMS client in unit tests. Prerequisite for live integration: owner-provided project ID/dataset and test account.
  - `browser-tier`: Playwright in Chromium → Testing Library/jsdom when browser binaries are unavailable; visual/responsive coverage is reduced under fallback.
- **Environment requirements**: Node.js >=22.21/npm; browser runtime for browser tests; Sanity project ID/dataset only for Studio/live query validation. No Docker or database required.
- **knownGaps**: The Sanity Free plan is limited to public datasets, has no Editor role, and provides two roles; content is public and the owner must author as an administrator. Without owner CMS identifiers, live editor/auth/published-query behavior cannot be validated; without the chosen production host/domain, host-specific headers, custom domain, sitemap base URL, and final deployed smoke test remain pending.
- **Test data strategy**: deterministic local fixture; isolated Sanity test dataset only if owner supplies one; never write test content to a production dataset without explicit approval.
- **Acceptance criteria**: every `REQ-XXX` passes its linked automated or documented manual test; lint has zero errors/warnings; strict typecheck/test/build pass; viewport tests report no horizontal overflow; public bundle contains no authoring token.
- **Validation review expectations**: verify that source fallback and CMS content agree on the Warkop project, Studio has no secret committed, user contact fields do not make network writes, and deployment actions were not performed.

## Phase 1: Setup

**Purpose**: Establish baseline evidence and make the requested content boundary explicit.

- [x] T001 [Plan:1.1] Record `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and dependency audit results without changing unrelated dependencies.
- [x] T002 [P] [Plan:1.1] Create `src/content/portfolio-defaults.ts` with one fact-checked Warkop Ya'reh project entry using the public repository README and user-confirmed repository/admin URLs.
- [x] T003 [Plan:1.1] Add focused tests in `src/test/example.test.tsx` proving that generic sample cards are absent and Warkop links are rendered with access-controlled labeling.
- [x] T004 [P] [Plan:1.2] Create `.env.example` documenting public CMS project ID/dataset and private Studio environment names without real identifiers or credentials.

## Phase 2: Foundational

**Purpose**: Add the typed CMS boundary and secure authoring foundation before connecting section components.

- [x] T005 [Plan:2.1] Add `@sanity/client` and `@sanity/image-url` to the React 18 app and create an isolated `cms/package.json` for the Sanity Studio, React 19, and matching type dependencies; update each lockfile without changing the app's React or Vite major.
- [x] T006 [P] [Plan:2.1] Define public content and CMS document types in `src/features/portfolio-content/content-types.ts` with strict optionality for fields that may be unverified.
- [x] T007 [P] [Plan:2.1] Define `siteSettings`, `project`, `experience`, and `skillGroup` schemas under `cms/schemas/` with required fields, URL rules, image alt text, ordering, and draft/published behavior.
- [x] T008 [Plan:2.1] Create `cms/sanity.config.ts`, `cms/sanity.cli.ts`, and root convenience scripts; require owner-provided project ID/dataset and use Sanity provider authentication rather than custom password storage.
- [x] T009 [Plan:2.2] Implement read-only Sanity client configuration in `src/features/portfolio-content/sanity-client.ts`; disable the client when public configuration is absent and never read or bundle a write token.
- [x] T010 [P] [Plan:2.2] Implement bounded published-only GROQ queries and image URL handling in `src/features/portfolio-content/portfolio-query.ts`.
- [x] T011 [Plan:2.2] Implement the portfolio content hook in `src/features/portfolio-content/use-portfolio-content.ts` using the existing TanStack Query client and typed success/error states.
- [x] T012 [Plan:2.2] Add unit tests for missing config, query success, empty published content, malformed CMS records, and request failure in `src/features/portfolio-content/`.
- [x] T013 [Plan:2.1,2.2] Verify package versions, lockfile integrity, Studio config typing, and the unchanged local Vite build before integrating content into UI.

## Phase 3: User Story 1 - Owner content authoring (Priority: P1)

**Goal**: Owner manages portfolio content through authenticated Studio, with draft/publish boundaries and schema feedback.

**Independent Test**: With owner-supplied Sanity identifiers, create and preview a draft; publish, verify public query visibility; unpublish, verify removal.

- [x] T014 [US1] [Plan:3.1] Assemble all schemas in `cms/sanity.config.ts` and provide an editor-friendly Studio structure for settings, projects, experience, and skills.
- [x] T015 [US1] [Plan:3.1] Add schema validation tests for missing titles, invalid links, missing image alt text, duplicate slugs, unsupported visibility, and ordering in `src/test/cms-schemas.test.ts`.
- [x] T016 [US1] [Plan:3.1] Keep document preview within the authenticated Studio experience and assert that published-only queries never expose drafts in `cms/` and `src/features/portfolio-content/`; do not add a public draft-preview token.
- [x] T017 [P] [US1] [Plan:3.1] Document first-user, project ID, dataset, schema deployment, bootstrap, and free-tier checks in `.github/portfolio-upgrade/README.md`.
- [ ] T018 [US1] [Plan:3.1] Build the Studio with supplied non-production configuration and verify no write credential is included in the public Vite bundle.

## Phase 4: User Story 2 - Published content on public site (Priority: P1)

**Goal**: All selected portfolio content is sourced from published CMS records when configured, with a safe local baseline.

**Independent Test**: Verify CMS configured, unconfigured, empty, and failed-read states independently.

- [x] T019 [P] [US2] [Plan:4.1] Refactor `src/components/HeroSection.tsx` and `src/components/AboutSection.tsx` to render typed profile/about/settings props while retaining the approved visual direction.
- [x] T020 [P] [US2] [Plan:4.1] Refactor `src/components/TechStackSection.tsx`, `src/components/ExperienceSection.tsx`, and `src/components/PhilosophySection.tsx` to render ordered CMS content without inventing fields.
- [x] T021 [US2] [Plan:4.1] Connect `src/pages/Index.tsx` to the typed content hook and pass one coherent published-content view model to all managed sections.
- [x] T022 [US2] [Plan:4.1] Add explicit accessible loading, empty, and error-with-local-baseline states in `src/pages/Index.tsx` and the relevant section components.
- [x] T023 [US2] [Plan:4.1] Add tests for published query presentation, unavailable service messaging, empty sections, stable baseline rendering, and route fallback in `src/test/example.test.tsx`.

## Phase 5: User Story 3 - Accurate project showcase (Priority: P1)

**Goal**: Display the real Warkop Ya'reh project and remove placeholder portfolio claims.

**Independent Test**: Check that the project card has source-grounded copy, the confirmed repository link, and an honest admin-preview label.

- [x] T024 [US3] [Plan:5.1] Replace project arrays and illustrative project cards in `src/components/ProjectsSection.tsx` with typed project records from CMS/default content.
- [x] T025 [US3] [Plan:5.1] Add source-grounded Warkop Ya'reh content and mark the supplied admin URL as authentication-required in `src/content/portfolio-defaults.ts`.
- [x] T026 [US3] [Plan:5.1] Verify external links use safe new-tab attributes when appropriate and visually distinguish repository from authenticated admin preview in `src/components/ProjectsSection.tsx`.

## Phase 6: User Story 4 - Reliable contact (Priority: P2)

**Goal**: Keep the no-backend contact handoff usable and accurately described.

**Independent Test**: Validate form boundaries and assert that submit does not issue CMS/API writes.

- [x] T027 [US4] [Plan:6.1] Refactor `src/components/ContactSection.tsx` to accept CMS-managed email/social settings while preserving `mailto:` draft generation and direct email fallback.
- [x] T028 [US4] [Plan:6.1,7.6] Add tests for invalid/valid boundaries, encoded draft fields, privacy messaging, and no network request on form submission in `src/test/example.test.tsx`.

## Phase 7: Polish and cross-cutting hardening

**Purpose**: Meet accessibility, SEO, security, CI, and deployment-preparation requirements.

- [x] T029 [P] [Plan:7.1] Review heading order, semantic landmarks, focus visibility, link names, image alt text, menu Escape behavior, and error announcements in all public `src/components/*.tsx` and `src/pages/*.tsx`.
- [x] T030 [P] [Plan:7.2] Add Playwright checks for navigation, CMS unavailable state, form validity, and no horizontal overflow at 320/390/480/768/1024/1440px in `tests/e2e/portfolio.spec.ts`.
- [x] T031 [Plan:7.1] Add reduced-motion and accessibility verification to `src/test/` and browser test scripts; resolve critical/serious violations rather than suppressing them.
- [x] T032 [Plan:7.3] Update `index.html` metadata and static robots/sitemap inputs only with verified owner/domain data; do not add a guessed canonical host or fabricated structured data.
- [x] T033 [Plan:7.4] Add `.github/workflows/ci.yml` to run locked dependency install, lint, typecheck, unit tests, and production build using supported Node versions.
- [x] T034 [Plan:7.4] Add `npm run check` to `package.json` to execute the defined quality gates in a consistent order without skipping failures.
- [x] T035 [Plan:7.5] Write `.github/portfolio-upgrade/README.md` deployment-preparation checklist for a static host and Sanity Studio, including environment variables, free-tier quota checks, rollback, and post-deploy smoke tests; do not deploy.
- [x] T036 [Plan:7.2] Run dependency/security audit and review each finding; remediate only findings directly applicable to the changed dependency graph and record unresolved upstream findings.
- [ ] T037 [Plan:7.2,7.6] Run lint, strict typecheck, unit tests, Playwright/browser checks, production build, and a final secret scan; report live Sanity and deploy verification as blocked until owner supplies project ID/dataset and hosting target.

## Dependencies and Execution Order

### Phase Dependencies

- **Phase 1 Setup**: independent evidence and baseline content; starts immediately.
- **Phase 2 Foundational**: depends on T001/T002; CMS integration and Studio are prerequisites for stories that depend on live CMS.
- **Phase 3 Owner authoring** and **Phase 4 public integration**: depend on typed schemas/query contracts in Phase 2. Their UI work may proceed in parallel after the content types are stable.
- **Phase 5 project showcase**: depends on the typed project contract and local baseline.
- **Phase 6 contact**: depends on site settings/contact profile types; no CMS write path is permitted.
- **Phase 7**: final integration depends on all implemented story phases; SEO host/domain checks remain deferred until supplied.

### Parallel Opportunities

- T002/T004, T006/T007, T010/T012, T019/T020, and T029/T030 can proceed in parallel when their shared contracts are stable.
- No independent task may create or assume a Sanity project, dataset, secret, billing upgrade, or hosted deployment.

## Implementation Strategy

1. Establish baseline tests and replace generic public project examples with the one confirmed Warkop project.
2. Build the CMS schema and read adapter while keeping the current site buildable without CMS identifiers.
3. Implement owner authoring and public content integration as separate deployable surfaces.
4. Verify functional behavior and hardening locally; stop before account provisioning or public publishing.
5. Hand off the remaining live integration and host-specific deployment steps once the owner configures a Sanity project and chooses a hosting provider.

## Requirement Mapping

| REQ ID | Description | Plan Items | Implementation Evidence |
|---|---|---|---|
| REQ-001 | Preserve routes, sections, navigation, and mailto fallback | 1.1, 4.1, 6.1 | `src/App.tsx`, `src/pages/Index.tsx`, `src/components/ContactSection.tsx` |
| REQ-002 | Manage all selected portfolio content in CMS | 2.1, 3.1, 4.1 | `cms/schemas/`, `cms/sanity.config.ts`, section components |
| REQ-003 | Draft/publish boundaries and published-only reads | 2.1, 2.2, 3.1 | `cms/schemas/`, `portfolio-query.ts`, schema tests |
| REQ-004 | Validate CMS records and image/link content | 2.1, 3.1 | `cms/schemas/`, `cms-schemas.test.ts` |
| REQ-005 | Use provider auth; no public write credential | 1.2, 2.1, 2.2, 3.1, 7.2 | `cms/sanity.config.ts`, `sanity-client.ts`, secret-scan/build evidence |
| REQ-006 | Display confirmed Warkop repository and admin links honestly | 1.1, 5.1 | `src/content/portfolio-defaults.ts`, `ProjectsSection.tsx` |
| REQ-007 | Remove unverified placeholder projects | 1.1, 5.1 | `portfolio-defaults.ts`, project rendering tests |
| REQ-008 | Local baseline without config and explicit CMS failure state | 2.2, 4.1 | `use-portfolio-content.ts`, `Index.tsx`, fallback tests |
| REQ-009 | Accessible explicit empty states, no fabricated content | 2.2, 4.1 | Section empty states and empty-query tests |
| REQ-010 | Validate contact, produce email draft, explain delivery limits | 6.1 | `ContactSection.tsx`, contact tests |
| REQ-011 | Accessibility, keyboard, reduced-motion, and responsive support | 7.1, 7.2 | Public section components, Playwright and accessibility tests |
| REQ-012 | Accurate SEO/robots/social metadata without guessed domain | 7.3 | `index.html`, `public/robots.txt`, metadata tests |
| REQ-013 | CI quality gates | 1.1, 7.4, 7.5 | `.github/workflows/ci.yml`, `package.json` |
| REQ-014 | Host-neutral deploy prep only | 1.2, 7.5 | `.env.example`, upgrade README, no deployment record |
| REQ-015 | Keep visitor contact data out of CMS/server | 6.1, 7.2, 7.6 | `ContactSection.tsx`, network-absence test, public bundle audit |

## Implementation Status

- **35 of 37 tasks completed.**
- **T018 blocked**: a Sanity project ID and dataset are owner-provided setup values; none were supplied, and project provisioning is not authorized. Studio typecheck passed, but live Studio build/auth/publish checks were not run.
- **T037 blocked**: `npm run check` passes and manual browser checks passed, but the local Playwright Chromium installer stalled during extraction. The local `npm run test:e2e` suite therefore remains unverified.
- Root dependency audit reports zero vulnerabilities. The isolated Studio audit reports 18 unresolved transitive advisories (13 moderate, 5 high); details and safe-fix assessment are in `README.md`.
- The production build completes with a maximum JavaScript chunk of 496.34 kB. Rollup still emits two benign upstream Zod annotation warnings; no warning suppression was added.
- A mobile Lighthouse audit reported Accessibility 100, SEO 100, and Best Practices 100. No Performance score was collected by that audit.
