# Technology Selection & Design Plan — 10 Websites

Principles
- **One project = one folder = one GitHub repo.** No shared packages between projects.
- A backend is added **only** when a site really needs to receive or store data (forms, orders, bookings, CMS). Each backend stores data in a local JSON file or SQLite, so every repo runs with zero external services. To use a real DB/email service, set the values in `.env`.
- All visual assets are **original** (SVG art, generated gradients, procedural WebGL). No template code, logos or photos were copied. Every image is defined in one data file per project, so you can drop in licensed photography later.
- Motion budget: `transform`/`opacity`/`clip-path` only; `prefers-reduced-motion` respected; cursor and magnetic effects only on fine pointers; WebGL has a static fallback.

| # | Project folder | Brand (new) | Based on | Frontend | Backend / Data | Motion stack | Why this stack |
|---|---|---|---|---|---|---|---|
| 01 | `website-01-pixio-inspired` | **Vestra** — fashion store | Pixio | Next.js 14 (App Router) + TypeScript + Tailwind | Next.js Route Handlers → JSON store (orders, newsletter, contact) | GSAP + ScrollTrigger, Lenis | eCommerce needs routing, SEO and server endpoints in one deployable app |
| 02 | `website-02-minimalin-inspired` | **Aurelle** — skincare boutique | Minimalin (home-4) | Vue 3 + Vite + Vue Router + Pinia + SCSS | Express.js API → JSON store | GSAP, Lenis, CSS | Vue's reactivity suits cart/countdown/filter UIs; a separate Express API keeps the backend simple |
| 03 | `website-03-uclean-inspired` | **Brightnest** — home cleaning | UClean | Astro + Tailwind | Astro API endpoints (`@astrojs/node`) → JSON store (bookings, contact) | GSAP + ScrollTrigger, CSS blobs | Mostly static content pages: Astro ships almost no JS, and the booking API sits in the same app |
| 04 | `website-04-clinox-inspired` | **Klinwerk** — commercial cleaning | Clinox | Vite multi-page HTML5 + Bootstrap 5 + SCSS + vanilla JS modules | Express.js API → JSON store (quote, booking, contact, newsletter) | GSAP + ScrollTrigger, SplitType | Classic agency/HTML template structure; Bootstrap grid matches the original layout system |
| 05 | `website-05-portfolio` | **Ayaan Rahman** — creative developer | Custom | React + Vite + TypeScript + React Router | Express.js contact API | React Three Fiber (Three.js) curved-plane gallery, Framer Motion page transitions, Lenis | WebGL gallery (jordigarreta pattern) plus route transitions |
| 06 | `website-06-creative-agency` | **Halcyon Studio** | Custom | Next.js + TypeScript + hand-written CSS | Route Handlers → JSON inquiries | GSAP, ScrollTrigger, SplitType, Lenis, custom cursor | Agency patterns (orizon/ohhmydesign): pinned horizontal work, split reveals |
| 07 | `website-07-marketing-agency` | **Pulsewave** — growth marketing | Custom | Nuxt 3 (Vue SSR) + TypeScript | Nuxt server routes → JSON leads + audit requests | GSAP + ScrollTrigger, Lenis | clickminion patterns (aurora hero, stacked sticky cases, dock nav); SSR for SEO |
| 08 | `website-08-information` | **Fieldnote** — knowledge hub | Custom | Astro + Content Collections (Markdown) + TypeScript | None (static). Client-side search index with Fuse.js | CSS + small GSAP reveals, reading-progress bar | Content-first IA, fastest reading experience, no server needed |
| 09 | `website-09-personal-branding` | **Nadia Karim** — leadership coach | Custom | SvelteKit + TypeScript | SvelteKit form actions → JSON store | GSAP parallax collage (themarcus pattern), full-screen menu | Small bundle, form actions give working forms without a separate API |
| 10 | `website-10-blogging` | **The Margin** — editorial magazine | Custom | Next.js + TypeScript + Tailwind | SQLite (built-in `node:sqlite`, zero native deps), signed-cookie admin auth, admin dashboard (CRUD posts, subscribers, messages) | Framer Motion, GSAP | Needs real CMS, auth, DB and newsletter, so it is a full-stack app |

## Brand & design direction

| # | Palette | Type | Signature motion |
|---|---|---|---|
| 01 Vestra | Cream `#FFF8EE`, ink `#111`, saffron `#FFC21A`, blush `#F6C7D0` | Clash-style display (Unbounded) + DM Sans | Hero product slider with clip reveal, category text marquee, magnetic add-to-cart, off-canvas cart drawer, newsletter modal |
| 02 Aurelle | Porcelain `#FBF7F4`, coral `#E9876F`, cocoa `#3A2A24` | Lora/Cormorant + Inter | Countdown timers, before/after slider, serif line reveals, Instagram drift carousel |
| 03 Brightnest | Sky `#3BA9F5`, deep navy `#13307A`, lemon `#FFE24A` | Quicksand + Open Sans | Floating gradient blobs, sparkle particles, count-up stats, pricing flip |
| 04 Klinwerk | Deep teal `#0E3B43`, saffron `#F7A600`, paper `#F6F4EF` | DM Sans | Paint-splash SVG morph, outlined text marquee, staggered cards, quote bar |
| 05 Ayaan | Charcoal `#0B0B0C`, bone `#EDEAE3`, signal `#C8FF3D` | JetBrains Mono + Inter Tight | WebGL curved gallery, gallery⇄list toggle, live clock, route transitions |
| 06 Halcyon | Paper `#F3F1EC`, ultramarine `#2B3BFF`, ink | Instrument Serif + Inter | Collaborator cursor, split headings, pinned horizontal work, blur-in sections |
| 07 Pulsewave | Navy `#070B1F`, mint `#5CF2C6`, white | Inter + Instrument Serif italic | Aurora hero, stacked sticky case cards, floating dock nav, ROI calculator |
| 08 Fieldnote | Off-white `#FAFAF7`, forest `#1F4D3A`, amber | Newsreader + Inter | Reading progress, ToC scroll-spy, instant search palette (⌘K) |
| 09 Nadia | Midnight `#141414`, sand `#E7DFD3`, terracotta `#C4553A` | Fraunces + Inter | Parallax collage over giant name, statement menu, theme toggle |
| 10 The Margin | Newsprint `#F7F5F0`, ink, vermilion `#E5382D` | Playfair Display + Source Serif + Inter | Masthead reveal, hover image previews, shared-layout page transitions |

## Build order
01 → 02 → 03 → 04 (reference-based), then 05 → 10. Every project gets: README (install / dev / build / deploy), `.env.example`, comments in the code, a 404 page, loading/error states, responsive layouts, SEO meta, sitemap/robots where relevant.
