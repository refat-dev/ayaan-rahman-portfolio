# Animation & Template Reference Report

Research date: 14 Dec 2026. Every site below was opened in a real browser. For each one I ran a detection script (global objects, loaded script URLs, CSS `@keyframes` names, `position: sticky` elements, canvas/WebGL contexts, `document.getAnimations()`), then scrolled, hovered and clicked by hand.

**Legend**
- ✅ **Verified**: I watched it happen in the browser, or it is proven by code that was actually loaded on the page (library object, keyframe names, a sticky element, a WebGL context).
- 🔎 **Inferred**: likely from the code, but I did not watch it happen.
- ❌ **Not present / not observed**: the feature was not found.

---

## Part A — Motion references

### 1. motion.so — "The general video agent"
**Stack (verified):** Next.js App Router (`/_next/static/chunks`) with CSS Modules (`HeroChat_*`, `gva_*`). No GSAP, Lenis, Three.js or Framer globals were present, so the motion is mostly **hand-written CSS keyframes**.

| Area | Effect | Status | How it works / trigger |
|---|---|---|---|
| Page load | Hero placeholder text fades and rises in (`HeroChat_appear`, 450 ms) | ✅ | CSS keyframe that runs on mount |
| Hero | Prompt box with a typing caret (`gva-caret`, 1 s infinite blink) and an upload slot that expands with an animated `grid-template-rows` (520 ms) | ✅ | CSS transition on grid rows, used for height-auto expand/collapse |
| Sticky storytelling | `div.gva_storyStage` is `position: sticky`. Scrolling past it moves a file thumbnail into the chat box ("Drop to attach") and plays the next agent step | ✅ | Sticky stage plus scroll-progress-driven classes |
| Background SVG | Pixel-art scene with drifting clouds (18 s), swaying leaves (3.8 s), rain (0.9–1.6 s), puddle ripples, window light | ✅ | SVG elements animated with infinite CSS keyframes |
| Logos | Customer marquee (`CustomerMarquee_marquee`, 26 s linear infinite) | ✅ | Translates a duplicated track |
| Progress | Workflow progress bar (`workflow-progress`, 7 s) plus a "travel" dot | ✅ | Keyframe on width/transform |
| Header | Sticky header; menu opens with `SiteChrome_menuEnter` | ✅ (sticky) / 🔎 (menu) | — |
| Micro | "Editability" fake collaborator cursors that breathe and blink | ✅ | Keyframes |
| Cookie banner | Slide-up consent card | ✅ | — |
| WebGL / 3D / custom cursor | — | ❌ | — |

**Takeaway:** shows that premium motion does not need heavy libraries. Narrative **sticky stage + CSS keyframes + marquee** works well.

### 2. jordigarreta.com — Creative developer portfolio
**Stack (verified):** Next.js (Turbopack chunks), **Three.js r183** (`window.__THREE__ = "183"`), one WebGL canvas, and **Lenis** smooth scroll (`html.lenis.lenis-smooth`).

| Area | Effect | Status | How it works / trigger |
|---|---|---|---|
| Hero / gallery | Full-screen WebGL scene: project images/videos mapped onto **curved planes arranged in a 3D cylinder/spiral**. The centre item is in focus; the rest bend away | ✅ | Three.js `PlaneGeometry` with a vertex bend, inside a cylindrical layout |
| Scroll | Scrolling rotates the spiral. The next project (e.g. "Butterfly Garden", 02) moves to the centre and the background colour changes to match it | ✅ | Lenis scroll value → camera/group rotation, lerped |
| Auto motion | The spiral drifts slowly on its own while idle | ✅ | rAF loop |
| UI overlay | Mono, uppercase micro-typography in the four corners (name, availability, live clock "BCN 11:13 PM", project meta) | ✅ | DOM over the canvas |
| View switch | `[ ] GALLERY / [ ] LIST`. Clicking LIST swaps to a dense table (name · type · stack · year) | ✅ | Route/state change with a fade |
| Smooth scroll | Lenis inertia | ✅ | — |
| Custom cursor / magnetic | — | ❌ | Not observed |

**Takeaway:** the template for **WebGL project galleries** with a gallery/list toggle and an editorial mono overlay. → Website 05 (Portfolio).

### 3. ohhmydesign.com — Design & development studio
**Stack (verified):** custom build, no GSAP/Lenis/Webflow. **matter-js 0.19** (2D physics) loaded from a CDN, 3 canvases (ruler ticks, a physics column, footer), and 50+ custom keyframes (`selDraw`, `penDraw`, `curMove`, `capyStep`, `ldbox`, `heroIn`, `popIn`, …).

| Area | Effect | Status | How it works / trigger |
|---|---|---|---|
| Loader | Design-tool loader (`ldmark`, `ldbox`, `ldbar`) | 🔎 from keyframes | Plays before `heroIn` |
| Hero concept | The page is dressed as a **design-tool canvas**: a top ruler with live px ticks (canvas), Figma-style selection boxes with handles and blue labels ("do not drag"), and a sky with drifting clouds | ✅ | Canvas ruler + absolutely positioned selection frames + `drift` keyframes |
| Collaborator cursors | A blue "You" cursor label follows the real mouse | ✅ | Pointer-follow element (`fcursor`, `cursor-layer`) |
| Selection draw | Selection rectangles draw themselves in (`selDraw`) and badges pop (`hpop`) | ✅ | — |
| Work slider | Centred project card carousel with prev/next, orange progress dashes and a selection frame around the active card | ✅ | Transform slider |
| Sticky pinned sections | `.sv-pin`, `.tq-pin` are sticky; content **blurs and scales in/out** as you scroll through them | ✅ | Sticky + scroll-linked `filter: blur()`/opacity |
| Physics | Tags/blocks fall and stack with physics | 🔎 (matter-js loaded, canvas `ph-col`) | matter-js world drawn to canvas |
| Live clock / status | "LIVE • 04:13 AM" in the bar | ✅ | — |

**Takeaway:** a playful **"tool-UI as brand"** concept, collaborator cursors, blur pin transitions and physics toys. → Website 06 (Creative Agency) and 07.

### 4. themarcus.com — Multidisciplinary artist (photo/film/sound)
**Stack (verified):** Next.js (rolldown runtime). No GSAP/Lenis/Three.js, so the motion is custom JS transforms. Keyframes: `storyDotProgress`, `meMusicSpin`, `me-mv2-dot-loading`.

| Area | Effect | Status | How it works / trigger |
|---|---|---|---|
| Hero | Huge **custom ligature logotype** ("MARCUS ERIKSSON" with interlocking letters) that fills the viewport | ✅ | SVG/lettering |
| Scroll gallery | Images fly up from below at **different speeds and sizes** over the giant name, which fades back. A strong multi-layer **parallax collage** | ✅ | Per-image translateY speed factors tied to scroll |
| Thumbnail intro | After load, a small portrait card slides in at the bottom-left | ✅ | Delayed transform |
| Menu | The hamburger opens a full-screen light overlay: "Marcus Eriksson is a multidisciplinary artist based in Vancouver." + Contact pill. Icon morphs to × | ✅ | Overlay with theme flip |
| Theme toggle | Bottom-left ◐ button (dark/light) | ✅ | — |
| Music | Spinning record widget (`meMusicSpin`) | 🔎 | — |

**Takeaway:** **parallax image collage over giant typography**, a full-screen statement menu, and a dark/light toggle. → Website 09 (Personal Branding) and 05.

### 5. orizon.co — UX design agency
**Stack (verified):** **Webflow** + jQuery + **GSAP 3.15** + **ScrollTrigger** + **SplitText** (all loaded), Finsweet cookie consent.

| Area | Effect | Status | How it works / trigger |
|---|---|---|---|
| Hero | Split layout: large "We make apps, websites & brands" with a gradient-coloured "We make" (split-text reveal); right column intro + "Let's talk" pill with avatars | ✅ (layout) / 🔎 (SplitText reveal, library loaded) | SplitText lines/words + GSAP stagger |
| Team visual | Blue card with a floating team avatar cloud around the logo | ✅ | Floating keyframes |
| Recent work | Large rounded project cards in a **horizontal track**. Cards shift horizontally while you scroll vertically | ✅ | GSAP ScrollTrigger pin + `x` scrub |
| Header | **Hides on scroll down, returns on scroll up**. Rounded "CONTACT US" button with a gradient | ✅ | ScrollTrigger `onUpdate` direction |
| "Why Orizon" | `why-orizon-reveal` keyframe | 🔎 | — |
| Cookie | Bottom consent card with Deny/Accept | ✅ | — |

**Takeaway:** a clean **agency pattern** of SplitText headings, a horizontal case-study scroller and a smart hide/show header. → Websites 06 and 07.

### 6. clickminion.com — Local SEO agency (Sydney)
**Stack (verified):** WordPress + Elementor + LiteSpeed, **GSAP 3.12.5 + ScrollTrigger**, **Lenis** (`html.lenis`). Keyframes: `cm-aur` (aurora), `cm-mq` (marquee), `cmArrow`, `cmSpark`, `cmGlow`.

| Area | Effect | Status | How it works / trigger |
|---|---|---|---|
| Hero | Dark navy with an **aurora glow** background. Headline "We turn local searches into *booked jobs.*" with an inline image pill and a mint italic serif accent (Instrument Serif) | ✅ | Radial-gradient aurora keyframe |
| Hero mockups | Three browser-window mockups of client sites fanned out | ✅ | — |
| Logo marquee | "Trusted by local businesses" infinite marquee | ✅ | `cm-mq` |
| Case studies | **Stacked sticky cards**: each case (Cleaneroo, MPJ Plumbing…) is a pastel card that pins and the next stacks over it | ✅ | Sticky cards with scale-down via ScrollTrigger |
| Floating dock nav | A pill dock (Work · Services · Let's talk · Reviews) **appears at the bottom after the hero** | ✅ | ScrollTrigger toggle |
| Section transition | Dark hero → light content with a large rounded top edge | ✅ | — |
| CTA micro | Arrow-in-circle button (`cmArrow`), spark/glow on CTAs | ✅ | — |
| Chat | "Ask us anything" chat pill + WhatsApp FAB | ✅ | — |

**Takeaway:** a **conversion-focused agency** pattern of aurora hero, stacked sticky case cards and a floating dock nav. → Website 07 (Digital Marketing Agency).

---

## Part B — Template references (layout to recreate)

### Template 01 — Pixio (Shop & eCommerce, Tailwind)
**Tech found:** Tailwind CSS, Swiper, WOW.js reveals, fonts **Lufga** (headings) + **DM Sans** (body). Cream background (#FFFAF3-ish), black buttons, yellow logo mark.
**Homepage section order (verified):**
1. Header: logo · Home/Shop/Blog/Portfolio/Pages/My Account (mega menus) · dark-mode, search, wishlist, cart (badge 5), off-canvas toggle. Cart and search are off-canvas drawers.
2. Hero product slider: big product title, price, Add to cart / View detail, rounded product image, next-slide peek with vertical "SUMMER" text, a circular arrow button, and a "Summer Collection — Trendy and classic" badge with an asterisk mark.
3. Wavy-edge colour band (yellow/black).
4. "Set your wardrobe" collection block (Woman collection / Child fashion cards).
5. Category marquee: "Shirts ✦ Shorts ✦ T-Shirt…" large outlined text.
6. Product grid (4-col): "GET 20% OFF" badge, wishlist/cart icon buttons, name + price.
7. Promo banners (Sale up to 50% — Summer 2024 / New Summer Collection).
8. "Great Saving On Everyday Essentials" product-plus-banner block with a 50% sale starburst.
9. Category cards slider ("Jacket", …).
10. Featured offer cards (20% OFF Luxury…, Summer 2024).
11. Blog: "Discover the most trending post" + rotating circular text button.
12. Newsletter modal popup (image left, form right) on scroll.
13. Footer: contact, newsletter input, recent posts, link columns, payment icons, ©.
**Inner pages offered:** shop (5 layouts), product detail (5 layouts), wishlist, cart, checkout, compare, order tracking, account, registration, blog (many), post types, portfolio, about, pricing, FAQ, team, contact, 404, coming soon.

### Template 02 — Minimalin home-4 (Skincare eCommerce, Bootstrap 5)
**Tech found:** Bootstrap 5 + jQuery plugins; font **Lora** (serif) everywhere; peach/coral accent (#F0907A-ish) on white/warm grey.
**Homepage section order (verified):**
1. Top announcement marquee bar (black): free shipping · no restocking fee · secure payment · online support.
2. Header: phone "Get Support" (left) · centred logo **Minimal**in with coloured suffix · currency, search, account, cart (right) · centred nav with "New"/"Hot" badges on Shop/Categories.
3. Hero slider on a blush background: product still-life + "Natural Collection / Face Skincare / Shop Now", with dots.
4. "Trending Products." 4 cards with New/-15% tags, **countdown timers** on some, colour swatches, old/new price, "View All".
5. Alternating feature rows (image ↔ text): "PureRadiance Youth Serum", "Luminance Renewal Face Cream" + Shop Now.
6. "Best Offer — Up to 50%" with a big countdown flanked by product images.
7. **Before/After comparison slider** ("Flawless Finish Foundation") with a bullet list.
8. Brand logo strip.
9. Testimonial slider on grey (large serif quote, name, dots).
10. Latest Blog (3 cards: date, title, Read More).
11. Follow on Instagram carousel.
12. Footer: About · centred logo + address · newsletter; payment icons; legal links.
**Inner pages:** shop, categories, single product, cart, checkout, wishlist, login/register, about, service, faq, blog, blog-details, contact.

### Template 03 — UClean (House cleaning)
**Tech found:** custom CSS + Owl Carousel + Swiper + WOW.js + jarallax parallax. Fonts **Quicksand** (headings) + **Open Sans**. Light-blue CTA (#3BA9F5-ish), deep blue sections (#1B3A8A-ish), yellow stats.
**Homepage section order (verified):**
1. Transparent header: logo · Home/Services/How it Works/About/Projects/Blog/Contact · "Need help? +1 5000 6000" · pill "Book Service Now".
2. Hero: soft blue/teal **blurred gradient blobs**, a "RELIABLE CLEAN" pill, giant "Sparkling Spaces", subtitle, CTA, cleaning-tools image at the bottom.
3. Dark-blue About: "Bringing Clean, Comfort, and Care Together" + overlapping image collage with sparkles.
4. "Our Cleaning Services": 6 image cards (Residential, Commercial, Deep, Move-in/out, Post-construction, Carpet).
5. 4 feature icons (Professional team, On time, Transparent pricing, Eco friendly).
6. Counters strip (65,250+ houses, 23,160+ customers, 150+ cleaners, 20+ years) on yellow.
7. Trust row: Trustpilot + Google ratings + "We Are a Trusted Cleaning Company".
8. "Top Six Reasons to Trust Us" (dark blue).
9. Pricing plans ($49 / $43 / $40 per hour/cleaner).
10. Testimonials carousel.
11. Video/image split: "Shine Brighter with Our Expert Touch" on light blue.
12. FAQ + "Join Our Team of Professional Cleaners" + footer.
**Inner pages:** services, service-single, how-it-works, about, projects, blog, contact, book-service.

### Template 04 — Clinox (Cleaning company)
**Tech found:** custom CSS + WOW.js. Font **DM Sans**. Deep teal (#0E3B43-ish) + orange/yellow accent (#F7A600-ish), playful paint-splash shapes.
**Homepage section order (verified):**
1. Top bar: socials · address · email · language.
2. Header: dot-grid off-canvas icon · logo "Clin**o**x" · Home/About/Shop/Pages/News/Portfolio · outline pill "Get Started Free".
3. Hero: centred "Cleaning Commercial House & **companies** (highlighted) in every country", "13 Years of experience" circle, cleaner portrait with **paint-splash** blobs, squiggle and broom icons.
4. Quick quote bar: phone + email + service select + Submit.
5. 3 service cards (01/02/03) with arrow doodles.
6. About: "A cleaning solution from System Cleaner offers", check points, experience badge, CEO signature.
7. Project slider (Commercial Cleaning — New York, USA) with arrow card.
8. Working process 3 steps.
9. Info + stats panel (address, contact, opening hours, 109k+ / 57% / 85k+).
10. Team grid ("Let's talk about Clean" + More Members).
11. Objectives/specialty tabs (vertical tab labels) + video thumbnail with a play button.
12. "Want to consult with our team?" CTA strip.
13. Testimonials slider.
14. Giant outlined **text marquee** ("Commercial . Home …").
15. Blog cards → footer "We'd like to Talk".
**Inner pages:** about, shop, shop-single, service, service-single, team, team-single, faq, pricing, testimonial, contact, booking, blog, blog-single, project, project-single.

---

## Part C — Motion pattern library (what I will reuse)

| # | Pattern | Seen on | Tech I will use |
|---|---|---|---|
| P1 | Lenis inertial smooth scroll | jordigarreta, clickminion | `lenis` + GSAP ticker sync |
| P2 | Split-text line/word mask reveal | orizon | GSAP + SplitType (free) |
| P3 | Image clip-path mask reveal | (agency standard) | GSAP `clipPath` + ScrollTrigger |
| P4 | Pinned horizontal case-study track | orizon | ScrollTrigger pin + scrub |
| P5 | Stacked sticky cards | clickminion | CSS sticky + GSAP scale |
| P6 | Floating dock nav after hero | clickminion | ScrollTrigger toggle |
| P7 | Hide-on-scroll header | orizon | Scroll direction listener |
| P8 | Parallax collage over giant type | themarcus | `data-speed` + ScrollTrigger |
| P9 | Full-screen statement menu | themarcus | GSAP timeline, clip-path |
| P10 | WebGL curved-plane gallery | jordigarreta | React Three Fiber + custom shader |
| P11 | Gallery ⇄ list view toggle | jordigarreta | State + layout animation |
| P12 | Collaborator cursor / custom cursor | ohhmydesign | rAF lerp follower |
| P13 | Blur-in pinned sections | ohhmydesign | sticky + scroll-linked filter |
| P14 | Narrative sticky stage | motion.so | sticky + progress classes |
| P15 | Infinite logo/text marquee | motion.so, clickminion, Pixio, Clinox | CSS keyframes (GPU translate) |
| P16 | Aurora/gradient-blob background | clickminion, UClean | CSS radial gradients + keyframes |
| P17 | Magnetic buttons | (requested) | pointer offset + GSAP quickTo |
| P18 | Page transitions | (requested) | View Transitions API / Framer `AnimatePresence` / GSAP overlay |
| P19 | Count-up stats | UClean, Clinox | IntersectionObserver + rAF |
| P20 | Before/after slider | Minimalin | Pointer-drag clip |

**Performance rules applied to every site:** animate only `transform`/`opacity`/`clip-path`; respect `prefers-reduced-motion` (all scroll scrubs and the cursor turn off); turn off the custom cursor and magnetic effects on touch devices; lazy-load images; turn off WebGL on low-power/touch devices and show a static fallback.
