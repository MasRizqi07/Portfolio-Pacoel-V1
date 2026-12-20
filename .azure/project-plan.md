# Jadwalin — Project Plan

**Status**: Approved
**Created**: 2026-12-18
**Mode**: New application

## 1. Project Overview

Jadwalin is a SaaS booking platform and local-services marketplace for Indonesia, beginning with a Jakarta pilot. It helps customers discover nearby services and book available time slots, while giving service businesses (tenants) and their staff tools to manage listings, schedules, and bookings.

The first release focuses on a simple directory searchable by category, city, and service; public service pages; guest booking with optional customer accounts; owner/staff dashboards; and an online checkout flow. The application is a new, independent product—not an upgrade or feature of the existing portfolio.

**Repository boundary (mandatory)**: Put the complete Jadwalin application in the new `jadwalin/` subfolder. All Jadwalin source code, configuration, dependencies, tests, and build/deployment files belong there. Do not modify, replace, install dependencies into, or otherwise alter the existing React/Vite portfolio at the repository root. The only permitted root-level change for this task is this `.azure/project-plan.md` file.

## 2. Requirements & Scope

### Confirmed product requirements
- Pilot market: Jakarta, Indonesia; support Indonesian cities and local service discovery in the product model.
- Public directory filters: category, city, and service.
- Public provider/service pages with availability and booking entry points.
- Guest checkout/booking and optional customer accounts.
- Owner and staff dashboard for tenant services, availability, and booking operations.
- Online payment architecture, with production payment activation blocked until the provider and merchant operations are configured.
- Email notifications for relevant booking and payment lifecycle events.
- Responsive, accessible, mobile-first experience.

### Explicitly out of scope for initial release
- Production payment capture or payout before all payment go-live blockers are resolved.
- Unverified payment status changes, fake reviews, fabricated customer records, or fabricated business-performance metrics.
- Broad marketplace features not required for discovery, booking, and tenant operations.
- Changes to the existing root portfolio.

### Demonstration and empty-state policy
Do not seed fake customers, reviews, or metrics. Prefer meaningful empty states. Any sample provider/listing data used for demonstrations must be clearly labeled as demonstration content throughout the UI and must not imply real availability, reviews, or transactions. Do not generate or use synthetic logos, avatars, provider photos, or testimonials; use text-only identity and neutral UI placeholders.

## 3. Application Architecture

Build a modular monolith with clear domain boundaries and one deployable API. Enforce tenant isolation in every tenant-scoped read/write, and keep public discovery data separate from private customer, booking, and operational data.

### Services
- **Frontend — `jadwalin/frontend`**: React, TypeScript, and Vite single-page application. Deploy to Azure Static Web Apps.
- **Backend API — `jadwalin/api`**: Azure Functions using TypeScript/Node.js. Organize functions and domain modules around discovery/catalog, tenant operations, availability, bookings, checkout/payment, notifications, and health/operations.
- **Background processing — within the API Function App**: Queue-triggered workers for outbox delivery, email, reconciliation, and retryable asynchronous work. Keep this in the modular monolith initially rather than introducing another independently deployed service.

### Azure platform and delivery
- Azure Static Web Apps for the web frontend.
- Azure Functions for HTTP APIs and queue-triggered background processing.
- Azure Database for PostgreSQL for transactional and marketplace data.
- Azure Blob Storage for application file/object needs and the Azure Functions host storage account.
- Azure Queue Storage for asynchronous work and outbox dispatch.
- Azure Key Vault for configured secrets; use managed identity for Azure service-to-service access wherever supported.
- Azure Application Insights and Azure Monitor for telemetry, diagnostics, and operational alerts.
- Bicep for infrastructure as code.
- GitHub Actions with OIDC federation for CI/CD authentication; do not put long-lived cloud credentials in repository secrets.

All deployment manifests, workflows, IaC, and application files created for Jadwalin must be under `jadwalin/`; preserve the root portfolio's existing files and toolchain.

## 4. Data, Integrations & Domain Workflows

### Data and tenant boundaries
- Use PostgreSQL as the system of record. Model tenants/businesses, users and tenant roles, service categories, service listings, locations, schedules, exceptions, slot holds, bookings, checkout/payment attempts, verified payment events, outbox messages, and audit-relevant state transitions.
- Include tenant identity in tenant-owned records and enforce authorization and tenant scoping in domain/API layers. Add database-level safeguards (including constraints and, where appropriate, row-level security) so a caller cannot access another tenant's private data by changing an identifier.
- Keep public listing fields intentionally separate from private tenant/customer data. Apply data minimization and define retention/deletion behavior for personal and payment-related records.
- Store files only when required; use private-by-default Blob containers, constrained upload types/sizes, and short-lived access links. Do not store card details.

### Booking and availability integrity
- Implement slot holds with an expiry and atomic conflict prevention. The operation that creates a hold/booking must be transactional and safe under concurrent requests; a slot must not be double-booked.
- Expire stale holds and make retry behavior explicit. Record booking state transitions and preserve an audit trail for operationally significant actions.
- Make notification and background-work dispatch reliable with a transactional outbox and idempotent consumers.

### Payments: safe integration boundary
- Selected provider: Xendit XenPlatform, with each approved service provider as a merchant sub-account and a flat IDR 10,000 platform commission routed to the platform account.
- Use a hosted checkout flow; never collect or persist raw card credentials in Jadwalin. Payment and split webhooks are separately authenticated and idempotently recorded.
- A full refund before service requires manual Xendit refund and split reconciliation. Refunds after service start require manual review; the API does not claim to perform provider money movement automatically.
- Merchant accounts bear Xendit processing fees. Configure an account-specific minimum booking amount that leaves enough balance for both those fees and the commission.
- Use a hosted checkout flow; never collect or persist raw card credentials in Jadwalin.
- Accept payment-state transitions only from a verified provider webhook/status reconciliation, or from the explicitly development-only local simulator. Verify webhook signatures, reject invalid/replayed events, persist event identifiers, and make processing idempotent.
- Implement reconciliation for delayed, missing, duplicated, and out-of-order provider events. Keep payment and booking state transitions consistent and auditable.
- A local payment simulator may exist only in development/test environments. Display a persistent, unmistakable **DEVELOPMENT PAYMENT SIMULATOR — NO REAL PAYMENT** banner/label on all related screens. It must not be deployable as a production payment method and must not represent a real payment as settled.
- Do not enable live checkout, production capture, or merchant-facing claims of payment readiness until provider selection and all go-live blockers in Section 8 are resolved.

### Notifications
- Send booking-related email asynchronously through a replaceable email-provider adapter. Use the outbox/queue for retries and idempotency; avoid exposing sensitive booking details in email. Keep provider credentials in Key Vault.

## 5. API, Identity & Security

Expose versioned, validated HTTP endpoints for public discovery, public listing details, availability, booking/slot holds, optional customer-account functions, and authenticated tenant/staff operations. Keep payment checkout and webhook endpoints narrowly scoped and auditable. Define consistent error responses, pagination/filter limits, request validation, and rate limits for public and sensitive endpoints.

- Require authentication and role/tenant authorization for owner/staff dashboard and management APIs. Customer accounts remain optional; guests can book with the minimum contact information needed to fulfill a booking.
- Derive the tenant and role from a trusted authenticated identity and server-side membership data, never from an untrusted request field alone. Do not leak whether private records exist across tenants.
- Use managed identity for Azure resource access. Keep secrets and provider credentials out of source, browser bundles, logs, and infrastructure outputs.
- Apply least privilege, secure headers, CSRF protections where applicable, CORS allowlists, input validation, abuse/rate controls, and safe logging with personal/payment data redacted.
- Validate webhook authenticity and idempotency before any payment-driven business state change. Treat browser redirects and client-submitted payment claims as untrusted.
- Use TLS, encryption at rest, backups/recovery planning, health checks, and operational monitoring. Avoid logging tokens, secrets, full payment payloads, or unnecessary personal data.

Selected identity provider: Microsoft Entra External ID using a custom OIDC provider in Azure Static Web Apps. Email OTP and email/password are provided by the configured External ID user flow. Owner applications remain pending until an administrator reviews them and manually associates an approved XenPlatform sub-account. Assign the `administrator` role through Static Web Apps Role Management; never infer tenant access from login alone.

## 6. Design System & UI

**Purpose**: Make it easy for people in Jakarta to find a suitable local service and book a real available time, while helping neighborhood businesses manage appointments with confidence.

**Design stance**: **Hangat editorial, terasa dekat dengan usaha lokal** — warm editorial, approachable, and grounded in local craft. Use a calm, single-tone visual system with a warm paper-like neutral foundation, one deep ink/forest or cocoa anchor, and restrained terracotta/saffron accents for emphasis. Maintain strong contrast and do not rely on color alone for meaning.

**Differentiation anchor**: Treat the service page as a concise, human-scale local business profile—clear service details, location, availability, and a direct booking action—rather than a generic marketplace card grid. Editorial typography and deliberate whitespace should make independent providers feel considered without fabricating social proof.

**Component Library**: Fluent UI v9, adapted through Jadwalin design tokens and composed into lightweight editorial patterns. Use accessible library primitives for controls, dialogs, navigation, and feedback; avoid raw placeholder `<div>` layouts where a semantic component is appropriate.

**DFII**: Target **8.5/10** (design-fit/identity intent): distinctive warm editorial presentation (8.5), consistent component/token system (9), clear marketplace-to-booking hierarchy (9), and accessible responsive interaction patterns (8). Validate through implementation review rather than treating this score as a substitute for usability testing.

**ENERGY**: 4/10 — calm and reassuring, with small accent moments for availability and confirmation.
**RHYTHM**: 6/10 — editorial pacing on discovery and service pages, with compact, task-focused dashboard and checkout layouts.
**MOTION**: 3/10 — restrained, purposeful transitions only; respect `prefers-reduced-motion` and provide an equivalent non-animated state.

### Experience and accessibility
- Prioritize mobile layouts and thumb-friendly booking controls; adapt cleanly to tablet and desktop dashboard use.
- Use semantic headings/forms, keyboard-operable controls, visible focus, accessible names, screen-reader status announcements, and WCAG AA contrast as the target.
- Provide clear loading, empty, error, unavailable-slot, hold-expiry, and success states. Distinguish pending payment from verified paid status.
- Show prices, currency (IDR), timezone (Asia/Jakarta), cancellation/booking terms, and payment status clearly when configured.
- Use text-only wordmark. Do not generate a logo, avatars, photos, or testimonials. Any demonstration content must be visibly labeled.

## 7. Delivery, Quality & Operations

Keep frontend and API modules testable independently while sharing only intentional typed contracts. Include unit tests for domain rules, API integration tests for authorization and tenant boundaries, concurrency tests for slot holds, and payment tests for invalid signatures, duplicate events, retries, out-of-order events, and simulator-only development behavior. Add end-to-end coverage for directory discovery, guest booking, owner/staff workflows, and payment-pending/verified states.

CI should install/build/test/lint the Jadwalin app from within `jadwalin/` and validate Bicep without touching or depending on the root portfolio build. Use separate development/test and production configuration; fail closed when production payment or identity configuration is incomplete. Add structured, privacy-safe telemetry for errors and workflow health, plus alerts for API failures, queue backlog, webhook failures, and reconciliation exceptions.

Document local development, environment configuration, migrations, deployment prerequisites, payment simulator restrictions, and operational recovery procedures within Jadwalin's own project documentation.

## 8. Decisions, Blockers & Go-Live Gates

These are mandatory decisions/configurations before any deployment that accepts real payments or represents the marketplace as production-ready:

1. Complete Xendit XenPlatform master-account activation and validate hosted checkout, webhook delivery, the IDR 10,000 split rule, split failure recovery, full refunds, and supported payment methods in sandbox.
2. Complete merchant onboarding/KYC and document merchant settlement timing, refund/chargeback operations, split reconciliation responsibilities, and support ownership.
3. Confirm Azure and payment-provider region/data-residency choices, service availability, and pricing/cost limits for the Jakarta pilot.
4. Configure and securely provision production secrets and endpoints, including Xendit API/callback secrets and Entra External ID client settings; validate Key Vault and managed identity references.
5. Review production identity, privacy notice/consent, data retention/deletion, customer support, incident response, backup/restore, monitoring, and legal/compliance requirements for the operating market.

Until these gates are complete, keep real payment capabilities disabled. The development simulator is never a substitute for provider onboarding or production payment verification.
