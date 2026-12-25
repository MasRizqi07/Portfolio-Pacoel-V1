# Pacoel.dev Portfolio

Personal software engineering portfolio and technical case-study monograph for Achmad Rizqi Mubarok, built with React 18, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, Zod, and Sanity CMS.

## Architecture

- `DESIGN.md`: Canonical visual tokens (Light & Dark WCAG AA+ verified), typography (`Instrument Serif`, `Plus Jakarta Sans`, `IBM Plex Mono`), and layout rhythm.
- `src/features/portfolio-content/`: Sanity client, GROQ queries, strict Zod runtime validation, and pure read-model projections (`projections.ts`).
- `src/pages/`: Multi-route views (`/`, `/projects`, `/projects/:slug`, `/notes`, `/notes/:slug`, and `*`).
- `cms/`: Isolated Sanity Studio v6 workspace.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Development

```sh
npm install
npm run dev
```

## Quality Checks

```sh
npm run check
npm run test:e2e
```

The contact composer validates the visitor's details and opens a prefilled email draft in their configured mail application. This site does not store or transmit form submissions to a backend server.
