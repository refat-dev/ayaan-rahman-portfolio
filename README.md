# Ayaan Rahman — Creative Developer Portfolio 

> **Live demo:** https://refat-dev.github.io/ayaan-rahman-portfolio/  
> **Repository:** https://github.com/refat-dev/ayaan-rahman-portfolio

## GitHub Pages deployment

The live demo is a static build published from the `gh-pages` branch:

```bash
npm install
npm run build:pages   # static build for https://refat-dev.github.io/ayaan-rahman-portfolio/
```

`build:pages` builds the site under the `/ayaan-rahman-portfolio/` base path and runs `scripts/gh-pages.mjs`, which prefixes the base path and adds `scripts/gh-shim.js`.

GitHub Pages can't run server code, so on the live demo the shim handles the `/api/*` calls in the browser. Forms, validation and the other flows still work, but the data is saved in your browser's localStorage, and every message says "(Demo mode: saved in your browser.)". To store real submissions on a server, deploy the normal Node build (`npm run build` + `npm start`), as described below.


A personal portfolio for a fictional creative developer. Its signature feature is a **WebGL curved-plane gallery**, based on the jordigarreta.com pattern from the Animation Reference Report.

## Pages
Index (WebGL stage, intro, selected work, services, CTA) · Work (filters + **Gallery ⇄ List** toggle) · 6 case studies (`/work/:slug`) · About (timeline, skills, awards) · Contact (working form) · 404

## Motion & interaction
| Effect | Implementation |
|---|---|
| 3D ring of bent project planes; scroll / drag to rotate, idle drift, mouse-tilt parallax, hover lift + zoom, click to open | React Three Fiber + custom GLSL (`src/three/Gallery.tsx`); posters generated on canvas from each project's palette |
| Active-project meta row that animates on change | Framer Motion `AnimatePresence` |
| Route transitions (lime curtain + content fade) | `AnimatePresence` + `Page` wrapper |
| Custom cursor (dot + lagging ring that grows with a label: *Drag / Open / View / Send*) | `Cursor.tsx` (rAF lerp, mouse only) |
| Line-mask text reveals, fade-ups | `Reveal.tsx` (`whileInView`) |
| Cursor-following preview card on the work list | Framer spring |
| Horizontal outlined text tied to scroll, case-study hero parallax + zoom, timeline line drawing, skill bars | `useScroll` / `useTransform` |
| Shared-layout switch between gallery and list | `LayoutGroup` + `layout` |
| Lenis smooth scroll, live Dhaka clock, glitch 404 | — |

**Fallbacks:** if WebGL is unavailable or `prefers-reduced-motion` is set, the stage shows an accessible static grid, and the cursor and smooth scroll are turned off.

## Stack
React 18 + TypeScript + Vite · React Router 6 · @react-three/fiber + three · Framer Motion 11 · Lenis · Express (contact API, history fallback). The three.js bundle is split into its own chunk and lazy-loaded.

## Run
```bash
npm install
npm run dev      # Vite :5173 + API :4005
npm run build    # type-check + build → dist/
npm start        # Express on PORT (default 4005) serves dist/ + /api/contact
```
Messages are stored in `DATA_FILE` (JSON). Swap in an email provider inside `server/index.js` if you prefer.

## Photography

All photos are free images from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license) and served from the Unsplash CDN in WebP/AVIF with responsive `srcset` and lazy loading. They are listed in `src/data/images.ts`; replace the ids there to use your own photos.

| Image | Photographer (Unsplash) | File |
|---|---|---|
| Aerial view of dark blue ocean with white surf | [@unstable_affliction](https://unsplash.com/@unstable_affliction) | [image](https://images.unsplash.com/photo-1565733293285-77aa342b22dd) |
| Silhouettes of people watching a glowing light installation | [@stelath](https://unsplash.com/@stelath) | [image](https://images.unsplash.com/photo-1772550018808-ebbcc271726c) |
| Tall building covered in plants | [@zachr1992](https://unsplash.com/@zachr1992) | [image](https://images.unsplash.com/photo-1693517596637-8190ac7afc0e) |
| Smartwatch with a dark textured band | [@sdaoudi](https://unsplash.com/@sdaoudi) | [image](https://images.unsplash.com/photo-1579586337278-3befd40fd17a) |
| Black vinyl record spinning on a turntable | [@a_ndrecip](https://unsplash.com/@a_ndrecip) | [image](https://images.unsplash.com/photo-1603048588665-791ca8aea617) |
| The Milky Way glowing blue and purple | [@andyjh07](https://unsplash.com/@andyjh07) | [image](https://images.unsplash.com/photo-1528722828814-77b9b83aafb2) |
| Portrait of Ayaan Rahman in dappled sunlight | [@al_kaium](https://unsplash.com/@al_kaium) | [image](https://images.unsplash.com/photo-1762709412743-3395ed866302) |
