# QA & Testing Report

Every project was tested on its own after a clean production build.

## Method
1. **Build**: production build of each project (`next build`, `vite build`, `astro build`, `nuxt build`, SvelteKit). All passed with exit code 0 and no type errors.
2. **Routing**: every page fetched from the production server, including dynamic routes. Unknown URLs return a real **404**.
3. **APIs / forms**: every endpoint tested with valid input (201/200) and invalid input (422 with readable messages). Honeypots and duplicate handling checked.
4. **Browser**: headless Chrome (desktop 1440×900 and mobile 390×844) loaded each site, scrolled the full page to fire every ScrollTrigger, and logged console/page errors (**none remaining**). Screenshots were reviewed visually.
5. **Interaction flows (end-to-end)**:
   - 01: hero add-to-cart → cart drawer → checkout API → order lookup (correct email ✓, wrong email → 404)
   - 02: register → place order → order history (session cookie); wrong password → 401
   - 03 / 04: booking with a server-recomputed price; past dates rejected
   - 05: WebGL gallery rendered with SwiftShader; contact API
   - 08: ⌘K palette search → Enter opens the guide; search page; topic filter
   - 10: admin redirect → bad login message → login → create article → visible on site → dashboard metrics; CSV export unauthorised → 401

## Issues found & fixed during QA
| Site | Issue | Fix |
|---|---|---|
| 01 | Shop search input lost focus while typing | removed remount key |
| 02 | Unicode header icons looked inconsistent | replaced with SVG icons |
| 03 | Cards with CSS `transition` never revealed (GSAP `from` captured the end state mid-transition) | switched to explicit `fromTo` + `clearProps` |
| 03 | Sitemap integration crashed the build (version mismatch) | pinned `@astrojs/sitemap@3.2.1` |
| 04 / 03 | Logo text spacing from flex `gap` | wrapped the wordmark in one span |
| 07 | Header invisible on light inner pages | route-aware light header variant |
| 07 | Punctuation after `<em>` wrapped onto a new line | adjusted copy |
| 09 | Class name collision between menu and intro text | renamed class |
| 10 | `node:sqlite` rows (null prototype) couldn't be passed to Client Components | rows converted to plain objects in the DB layer |

## Accessibility & performance checklist (all sites)
- Skip link, semantic landmarks, labelled form controls, visible focus styles, `aria-expanded` / `aria-pressed` / `aria-current`, keyboard-closable menus and modals (ESC)
- `prefers-reduced-motion` turns off smooth scroll, scrubbed animations, cursors and parallax
- Motion animates only transform / opacity / clip-path / filter; heavy 3D (site 05) is lazy-loaded and code-split, with a static fallback
- Self-hosted fonts (no third-party font requests); original SVG/procedural art (no heavy images)
- Per-page titles and descriptions, canonical URLs, sitemaps / robots, JSON-LD where relevant

## Known limitations (honest notes)
- Payments: e-commerce sites (01, 02) record orders as *pay on delivery*. Stripe integration points are documented in their READMEs.
- Emails: forms store submissions in JSON/SQLite. Connect an email provider (Resend, Postmark, SMTP) where noted.
- Imagery is original SVG / generative art. Swap in licensed photography via each project's data files.
