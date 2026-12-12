# Portfolio Upgrade Architecture Index

## Implementation Guide

This index is not the full contract. Do not implement from this file alone; follow the artifact paths below.

### Global artifacts

- `unit_graph.yaml`
  - Who reads: all implementation workers.
  - Use for: current route boundaries, source anchors, shared root references.
  - How to consume: select the assigned unit and preserve its declared exports and route.
- `shared_modules.yaml`
  - Who reads: workers touching application providers or routes.
  - Use for: the shared app shell and fields visible to both routes.
  - How to consume: filter `modules` by the unit's `shared_refs`; use only listed fields.
- `wire_contracts.yaml`
  - Who reads: workers changing external/service boundaries.
  - Use for: existing external wire contracts. Currently empty; the Sanity GROQ read contracts are new work specified in the feature plan.
- `cross_unit_state.yaml`
  - Who reads: all route owners.
  - Use for: implicit state flows. Currently none are recorded.
- `project-structure.md`
  - Who reads: all workers.
  - Use for: measured codebase layout and current layer boundaries.
- `tech-stack.md`
  - Who reads: all workers.
  - Use for: existing package/runtime facts; planned Sanity packages are not yet installed.

### Unit: `portfolio-home`

- External trigger: browser route `/`.
- Must read:
  - `units/portfolio-home/behavior.yaml` — preserve navigation, form validation, mailto behavior, and error state.
  - `units/portfolio-home/bindings.yaml` — preserve the `/` route.
  - `units/portfolio-home/unit_decomposition.yaml` — advisory only; `commit: false`.
- Relevant global rows:
  - `shared_modules.yaml` rows where `used_by_units` includes `portfolio-home`.
  - `wire_contracts.yaml` rows where `unit` equals `portfolio-home`; none exist currently.
  - `cross_unit_state.yaml` flows where `writer.unit` or `reader.unit` equals `portfolio-home`; none exist currently.
- Before DONE report: artifact paths read, preserved behavior, unresolved external Sanity configuration, and test/build/browser evidence.

### Unit: `not-found-page`

- External trigger: browser route `*` when `/` does not match.
- Must read:
  - `units/not-found-page/behavior.yaml` — preserve the visible not-found fallback.
  - `units/not-found-page/bindings.yaml` — preserve catch-all route ordering and client-side fallback behavior.
  - `units/not-found-page/unit_decomposition.yaml` — advisory only; `commit: false`.
- Relevant global rows:
  - `shared_modules.yaml` rows where `used_by_units` includes `not-found-page`.
  - `wire_contracts.yaml` rows where `unit` equals `not-found-page`; none exist currently.
  - `cross_unit_state.yaml` flows where `writer.unit` or `reader.unit` equals `not-found-page`; none exist currently.
- Before DONE report: artifact paths read, route verification, and test/build evidence.
