# Feature Specification: Portfolio CMS and Production-Readiness Upgrade

**Created**: 2026-12-12  
**Status**: Ready for implementation  
**Input**: User-approved full portfolio upgrade with a Sanity CMS, free-tier-only policy, all portfolio content managed, Warkop Ya'reh as a featured project, and deployment preparation without publishing.

## Scope Baseline

- **Discovery method**: Recursive inventory of `src/`, review of the existing portfolio routes, React sections, package manifest, test/build configuration, and the user-provided public Warkop Ya'reh repository.
- **Total items discovered**: 72 files under `src/` (including 49 reusable UI primitives, hooks, pages, app files, tests, and one profile image).
- **Items in scope**: Portfolio entry shell and public sections, project content, CMS schemas and read integration, tests, runtime configuration examples, SEO/accessibility/performance hardening, CI and deployment handoff documentation. Existing generic UI primitives are context-only unless an implementation task proves a direct need.
- **Confirmed decisions**: Sanity is the CMS; manage profile/about, projects, experience, tech stack, social/contact and portfolio settings; allow necessary packages; use free tier only; prepare deployment but do not provision or publish; display the Warkop Ya'reh repository and admin URL as project links.

## User Scenarios & Testing

### User Story 1 - Owner updates portfolio content (Priority: P1)

As the portfolio owner, I can authenticate through the CMS provider and create, edit, preview, publish, unpublish, and archive portfolio content without editing React source.

**Why this priority**: The selected CMS is the core requested capability and removes routine content edits from source code.

**Independent Test**: With a configured Sanity project, create a draft project, verify that it is absent from the public site, publish it, and verify that it appears; unpublish it and verify that it disappears.

**Acceptance Scenarios**:

1. **Given** a configured CMS project and an authenticated editor, **When** the editor updates a profile, project, experience, skill group, or social/contact setting, **Then** the document is validated against its schema and can be saved as a draft.
2. **Given** a draft project, **When** the authenticated editor reviews its Studio document preview, **Then** the draft remains inside the signed-in Studio and is not exposed by the public portfolio query.
3. **Given** a published document, **When** the editor unpublishes or archives it, **Then** the public read query no longer returns it.

### User Story 2 - Visitor sees the current portfolio (Priority: P1)

As a visitor, I can browse accurate, readable portfolio content on desktop or mobile even when the CMS is not yet configured or temporarily unavailable.

**Why this priority**: The portfolio must remain useful throughout CMS setup and external service failures.

**Independent Test**: Load the site with no CMS environment variables, with a working CMS, with an empty published dataset, and with a failed CMS request. Verify the appropriate local baseline, CMS content, empty state, or visible recovery state in each case.

**Acceptance Scenarios**:

1. **Given** the CMS is configured and reachable, **When** a visitor opens `/`, **Then** only published public documents appear in the intended portfolio sections.
2. **Given** CMS configuration is missing or a CMS request fails, **When** the visitor opens the site, **Then** the site remains navigable with the bundled baseline and clearly communicates that current CMS content could not be loaded.
3. **Given** the CMS returns no published projects or sections, **When** a visitor reaches that section, **Then** a useful empty state is shown instead of fabricated portfolio content.
4. **Given** an unknown route, **When** a visitor opens it, **Then** the not-found page and return-home path remain available.

### User Story 3 - Visitor reviews real project work (Priority: P1)

As a prospective collaborator or recruiter, I can understand the Warkop Ya'reh project and reach its public repository and admin preview without misleading claims about access or operational status.

**Why this priority**: The current project cards are generic examples; the user supplied and confirmed a real project reference.

**Independent Test**: Inspect the featured project card and follow its repository and admin links; verify the admin link is identified as an access-controlled preview and the description is grounded in the public repository.

**Acceptance Scenarios**:

1. **Given** the portfolio is loaded, **When** a visitor views featured work, **Then** the Warkop Ya'reh project shows its verified repository URL and the supplied admin preview URL.
2. **Given** the admin preview requires a session, **When** a visitor follows the link, **Then** the portfolio does not imply that the admin dashboard is publicly accessible.
3. **Given** no other verified portfolio project data has been supplied, **When** project cards render, **Then** no invented projects or fabricated demo links are presented.

### User Story 4 - Visitor contacts the owner accessibly (Priority: P2)

As a visitor, I can submit a constrained contact form that opens a prefilled email draft, understand that delivery depends on my mail application, and use direct contact links as a fallback.

**Why this priority**: Reliable contact is a core portfolio journey, while a server-backed mail service was not selected.

**Independent Test**: Submit valid and invalid data, verify required/email/length constraints, generated draft content, user-facing status, and direct email fallback without sending data to a server.

**Acceptance Scenarios**:

1. **Given** missing or invalid fields, **When** the visitor submits, **Then** native validation blocks submission and no mailto navigation occurs.
2. **Given** valid name, email, and message fields, **When** the visitor submits, **Then** an encoded draft is addressed to the configured portfolio email and the UI explains that the email app must send it.
3. **Given** the visitor has no configured mail handler, **When** the handoff cannot complete, **Then** the direct email link remains available and no success claim is made about delivery.

### User Story 5 - Visitor uses the site with assistive technology or reduced motion (Priority: P2)

As a visitor using a small screen, keyboard, screen reader, or reduced-motion preference, I can navigate and understand all public portfolio content.

**Why this priority**: The portfolio is a public-facing product and needs to support its visitors across devices and accessibility preferences.

**Independent Test**: Verify the full page at 320, 390, 480, 768, 1024, and 1440 CSS pixels; navigate using only a keyboard; emulate reduced motion; and run automated accessibility checks.

**Acceptance Scenarios**:

1. **Given** a viewport from 320px to 1440px, **When** the visitor traverses the page, **Then** no horizontal page overflow occurs and content remains usable.
2. **Given** keyboard-only input, **When** the visitor navigates links, menus, and the contact form, **Then** focus is visible and the mobile menu can be opened, used, and closed with Escape.
3. **Given** reduced motion is enabled, **When** the page loads and sections enter view, **Then** non-essential motion is suppressed or minimized without hiding content.

## Requirements

### Functional Requirements

- **REQ-001**: The public site MUST retain the current portfolio sections, `/` route, catch-all not-found behavior, in-page navigation, and contact mailto fallback.
- **REQ-002**: The owner MUST be able to edit profile/about, projects, experience, skill groups, social/contact links, and site-level portfolio settings through Sanity Studio.
- **REQ-003**: CMS-authored documents MUST support draft and published states; public queries MUST return published documents only.
- **REQ-004**: Each managed content type MUST validate required fields, slug uniqueness where applicable, external URLs, image alt text, ordering, and publish visibility before publication.
- **REQ-005**: CMS authentication and authoring MUST use Sanity Studio/provider access controls; the public browser bundle MUST contain no write token or private credential.
- **REQ-006**: The public project data MUST include the user-confirmed Warkop Ya'reh repository (`https://github.com/MasRizqi07/warkop-yareh`) and admin preview (`https://warkop-yareh-admin.vercel.app/`) with honest access labeling.
- **REQ-007**: Unverified placeholder project cards MUST not be presented as real completed work; until replaced by verified CMS records, the Warkop project is the only preloaded featured project.
- **REQ-008**: The public site MUST use a local, reviewed baseline when CMS configuration is absent and MUST expose a clear status when a configured CMS request fails.
- **REQ-009**: Empty CMS collections MUST render explicit, accessible empty states and MUST NOT be replaced with invented business or portfolio claims.
- **REQ-010**: The contact form MUST validate name, email, and message length, encode content into a mailto draft, preserve direct contact links, and explain that delivery is not confirmed by the website.
- **REQ-011**: Public navigation, content hierarchy, form labels, image alternatives, visible focus, color contrast, reduced-motion handling, and responsive layouts MUST meet WCAG 2.2 AA checks for in-scope UI.
- **REQ-012**: The site MUST provide meaningful page title, description, social preview metadata, robots directives, and structured data only where the data is known and validated; it MUST NOT guess a canonical production domain.
- **REQ-013**: CI MUST run lint, typecheck, unit tests, and production build on supported Node.js versions and prevent regressions from merging.
- **REQ-014**: Deployment preparation MUST include documented environment variables, CMS setup and content bootstrap steps, host-neutral build requirements, and a pre-publish checklist; it MUST NOT create accounts, provision paid services, or publish the site.
- **REQ-015**: User-submitted contact data MUST remain in the visitor's browser and email client; the site MUST NOT persist or transmit it to the CMS.

### Key Entities

- **Site settings**: owner identity, hero/about text, contact/social data, metadata, availability text, and content revision.
- **Project**: title, summary, category, technologies, cover/media with alt text, repository/demo links, ordering, and published status.
- **Experience entry**: title, organization if known, date label, description, ordering, and published status.
- **Skill group**: category title, ordered skills, description, and published status.
- **Contact profile**: public email and social links used by display and contact handoff.
- **Media asset**: image asset, descriptive alt text, focal point, and usage context.

### Assumptions and Constraints

- Sanity is selected as a managed headless CMS and is restricted to its free tier. Its Free plan requires public datasets and provides administrator/viewer roles but not the Editor role, so this portfolio's CMS content must be public and owner authoring requires an administrator account. If the required workload exceeds the free tier, stop and request approval; do not activate paid usage.
- The portfolio front end remains a static Vite/React deployment; the CMS Studio is separately buildable/deployable.
- The user has approved adding dependencies needed for Sanity integration, but no account creation, CMS project provisioning, domain configuration, or deployment is approved.
- Draft review uses the authenticated Studio document preview; no live draft preview is added to the public static site because it has no trusted server boundary for draft credentials.
- `SANITY_PROJECT_ID`, dataset, and hosting provider are user-owned setup values and must not be fabricated or committed as secrets.
- Warkop Ya'reh project facts are based on its public repository README and user-confirmed links. The admin preview may require authentication; no private admin behavior is assumed.
- No blog, backend contact delivery, analytics, database migration, payment processing, or CMS for the Warkop Ya'reh project itself is in this scope.

## Success Criteria

### Measurable Outcomes

- **SC-001**: An authenticated editor can create and publish a project without editing source files; it appears on the public portfolio after publication and disappears after unpublishing.
- **SC-002**: Public pages remain navigable when CMS configuration is absent, the CMS returns no content, or a request fails; each non-normal condition is distinguishable to users.
- **SC-003**: Every managed content type accepts a complete valid record and rejects each tested missing or invalid required field with actionable validation feedback before publication.
- **SC-004**: At viewports 320, 390, 480, 768, 1024, and 1440px, the page has zero horizontal overflow and all primary actions remain visible and operable.
- **SC-005**: All primary portfolio and contact journeys pass keyboard-only and automated WCAG 2.2 AA checks, with no critical or serious automated accessibility violations.
- **SC-006**: In a repeatable mobile Lighthouse run against the production build, Performance, Accessibility, and SEO each score at least 90; any score below target is recorded with remediation evidence.
- **SC-007**: All lint, strict typecheck, unit tests, browser tests, and production build checks pass in CI with no lint warnings.
- **SC-008**: No secret, Sanity write token, visitor contact submission, fabricated project, or unverified production domain is present in the shipped public bundle.

## Requirements Quality Checklist

- [x] All requirements use unique sequential REQ-XXX identifiers.
- [x] Each requirement is testable and included in a user scenario or explicit quality criterion.
- [x] User scenarios are prioritized and independently testable.
- [x] Success criteria are measurable and user-focused.
- [x] Architecture decisions and external setup constraints are documented.
- [x] No paid service provisioning, public deployment, or unapproved data collection is implied.
