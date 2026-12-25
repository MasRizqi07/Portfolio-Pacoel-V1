# Security Policy

## Security Boundaries of This Repository

`pacoel-portfolio` is a static public frontend paired with an optional, read-only public Sanity CMS dataset.

- **No Backend Storage for Visitor Data:** The contact composer (`src/components/ContactSection.tsx` and `src/lib/contact-draft.ts`) validates inputs locally and opens a prefilled `mailto:` link in the visitor's email client. No form data is transmitted to or stored on a server.
- **No Secrets in Client Code:** `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET` are public read-only dataset identifiers. Write tokens, API keys, and private personal identifiers must never be committed to this repository or prefixed with `VITE_`.
- **Runtime Input Validation:** All external Sanity GROQ responses are parsed through strict Zod schemas (`src/features/portfolio-content/content-types.ts`). External URLs are restricted to `http://` and `https://` (`socialLinks` additionally permits `mailto:`), preventing `javascript:` or `data:` URI injection.
- **Safe Text Rendering:** Engineering notes and case study fields render as structured React text nodes without raw HTML injection (`dangerouslySetInnerHTML` is never used).

---

## Reporting a Vulnerability

If you discover a security issue in this repository or its dependencies:

1. **Do not open a public GitHub issue** for active vulnerabilities.
2. Email **achmadriskim07@gmail.com** with:
   - A clear description of the issue and affected file(s) or dependency.
   - Steps to reproduce or minimal proof of concept.
   - Suggested remediation if available.

Reports are reviewed directly by the repository owner and resolved through targeted dependency updates or source fixes.
