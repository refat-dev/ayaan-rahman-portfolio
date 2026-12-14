# Ayaan Rahman — Creative Developer Portfolio (Website 05)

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
