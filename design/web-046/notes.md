# WEB-046: the site rebuilt from 21st.dev blocks and React Bits, KINDA art direction kept

Branch `proto/blocks-21st`. Same copy (`src/content/site.json`), new structure. `proto/elias-vent` and `proto/designer-tools` are untouched.
Look: `1440-*.png`, `375-*.png` (one per section), `strip-hero-entrance.png` (100 ms to 2 s after load), `1440-reduced-motion-hero.png`, `375-nojs-full.png`.
Reproduce: `npm ci`, `npm run build`, `npx astro preview --port 4447`, `node tests/web-046-shots.mjs`, `node tests/redesign-e2e.mjs http://localhost:4447`.

## How the blocks were obtained

The 21st.dev registry now requires an account API key: `npx shadcn@latest view https://21st.dev/r/manuarora700/timeline` and `GET https://21st.dev/api/v1/components/install/…` both returned 401 (2026-12-10). The component pages do not include the source when you are not logged in. Creating an account is an outward action, so I did not create one. Instead I took each block from its author's public MIT source, which is the same code 21st.dev serves:

- **twblocks** by Tommy Jepsen (21st.dev author `tommyjepsen`), MIT: `github.com/tommyjepsen/twblocks`, files `blocks/*/*.tsx`.
- **Aceternity UI** by Manu Arora (21st.dev author `manuarora700`): public registry `https://ui.aceternity.com/registry/timeline.json`.
- **React Bits** (MIT): `https://reactbits.dev/r/<Name>-TS-TW`. I fetched the JSON and copied `files[].content` into `src/components/reactbits/`. The shadcn CLI was not needed.

I left out the Tailark blocks (21st.dev author `meschacirung`): their registry needs a paid sign-in.

## Page structure (old → new)

| # | Section | Block (21st.dev page) | Source used |
|---|---|---|---|
| 0 | Top bar | twblocks header1, 21st.dev « header » by tommyjepsen | `blocks/header/header1.tsx` |
| 1 | Hero (#top) | twblocks hero1, `21st.dev/@tommyjepsen/components/animated-hero` | `blocks/hero/hero1.tsx` + React Bits **CurvedLoop** |
| 2 | Vision (#vision) | twblocks hero3, `21st.dev/@tommyjepsen/components/hero-with-image-text-and-two-buttons` | `blocks/hero/hero3.tsx` + React Bits **ScrollReveal** |
| 3 | Trois temps (#ou-on-va) | Aceternity Timeline, `21st.dev/@manuarora700/components/timeline` | `ui.aceternity.com/registry/timeline.json` |
| 4 | Kinda Plugin (#lilt) | none: `LiltScreen.astro` unchanged | — |
| 5 | Statement + 82,6 % | twblocks stats2, `21st.dev/@tommyjepsen/components/stats-section-with-text` | `blocks/stats/stats2.tsx` |
| 6 | Principles (#principes) | twblocks feature6, `21st.dev/@tommyjepsen/components/feature-section-with-bento-grid` | `blocks/feature/feature6.tsx` |
| 7 | Questions (#questions) | twblocks faq1, 21st.dev « faq » by tommyjepsen | `blocks/faq/faq1.tsx` |
| 8 | Contact (#contact) | twblocks cta1, 21st.dev « cta » by tommyjepsen | `blocks/cta/cta1.tsx` + React Bits **Magnet** |
| 9 | Footer | twblocks footer1, 21st.dev « footer » by tommyjepsen | `blocks/footer/footer1.tsx` |

Order changes compared with the current site: the separate ticker band is gone (its words now run on the hero's wave); the statement keeps its place right after the LED block, because the block's pixel seams are drawn for soft above and rose below. Principles, FAQ and contact now each have their own layout instead of the same 12-column list.

## What changed in each block to fit the DA

Rules for every block:
- Tailwind utilities only, with no preflight.
- Tailwind's default theme is removed (`--*: initial` in `src/styles/blocks.css`), so only KINDA colours, an 8 px radius and a pill radius exist as utilities. A copied `bg-violet-500`, `shadow-lg`, `rounded-2xl` or Inter font generates nothing.
- Type always comes from the KINDA classes (`display`, `h1`, `h2`, `corps`, `body`, `label`) in Archivo Narrow; the block's `text-5xl tracking-tighter` and similar classes were dropped.
- Lucide icons, shadcn `Badge`/`Button` and Radix were removed. A badge becomes the KINDA outline étiquette and a button becomes the KINDA pill (`.btn`).
- Surlignage appears three times: « grandir », « La place », « y croient ».

- **Top bar (header1).**
  - Kept: the three-column grid (anchors left, logo centred, action right) and logo-left/menu-right on phones.
  - Removed: Radix NavigationMenu with dropdowns, « Book a demo / Sign in / Get started », the Lucide Menu/X icons, and the `shadow-lg` mobile panel.
  - KINDA: the text « Menu »/« Fermer » button, the opaque slide-down panel and the current-section underline. The existing `fx/topbar.ts` is unchanged.
- **Hero (hero1).**
  - Kept: the centred column (badge, title, two buttons).
  - Changed: on the rose flat, the badge is an étiquette with `site.role` and the title is the tagline (H1/LCP). The block's paragraph is removed because the tagline already says it.
  - Added under it: the pâle KINDA logo, rising from the bottom edge, and the ticker words running over it on a wave. That wave is React Bits CurvedLoop, decorative and `aria-hidden`.
  - Three étoiles.
- **Vision (hero3).**
  - Kept: two columns.
  - Changed: the `bg-muted` placeholder square on the right becomes the bio, under a rose-500 rule, so it works without a photo.
  - Removed: badge and buttons.
  - The statement uses React Bits ScrollReveal.
- **Trois temps (Aceternity Timeline).**
  - Kept: the rail, the sticky step label beside its content, and the beam filling with the scroll.
  - Rewritten as static Astro, with no React and no framer-motion. The beam is a GSAP ScrollTrigger scrub on `--beam`.
  - Restyled:
    - the purple→blue gradient beam becomes a flat prune line on a rose-500 2 px rail;
    - the fading `mask-image` is removed;
    - the grey dots become a rose-100 disc with a prune ring;
    - the `font-bold text-neutral-500` titles become H1 in prune;
    - the names are in H2, the line in Corps.
  - Without JS or with reduced motion the beam is full.
- **Statement (stats2).**
  - Kept: words left, figures right.
  - KINDA has one sourced figure, so the right column holds only that figure, at Chiffre size, with its label and source. There are no trend arrows, deltas or bordered rounded tiles.
  - Also: a rose-50 rule, the licorne sitting on it, two étoiles, and no count-up.
- **Principles (feature6 bento).**
  - Kept: the 2/1 · 1/2 bento of four.
  - Restyled: cells are flat colour fields (rose-100, rose-500, rose-500, rose-100) with the 8 px radius, no border and no shadow.
  - The Lucide `User` icon becomes the ordinal 01–04 in H1. Badge and sub-paragraph removed.
  - There are no icons, so it is not an « icon + title + text » grid.
- **FAQ (faq1).**
  - Kept: the heading column on the left (sticky on desktop) and the accordion on the right.
  - The Radix accordion is replaced by the site's own: one open at a time, `aria-expanded`, answers in the HTML.
  - The badge is the étiquette « Questions », reusing the footer label. The block's paragraph is removed. The action is the ghost pill to the mail.
- **Contact (cta1).**
  - Kept: one centred panel.
  - Restyled: `bg-muted rounded-md` becomes rose-100 with the 8 px radius and no shadow.
  - Changed: the badge is an étiquette with `contact.label`, and there is one action instead of two. The mailto pill is wrapped in Magnet. The address and networks sit below.
- **Footer (footer1).**
  - Kept: brand and line left, links right.
  - Restyled: `bg-foreground text-background` (dark) becomes the rose flat with prune text.
  - Changed: the brand line is `site.role` at H2. The address/legal column becomes the email and networks.
  - Below: the full-width pâle logo with its letters rising, as before.

## React Bits components

- **CurvedLoop** (`https://reactbits.dev/r/CurvedLoop-TS-TW`): the hero wave.
  - Changes: the jacket is no longer `min-h-screen`; the SVG is `aria-hidden`.
  - Props: weight 400, shape `wave`, separator « · », colour = currentColor (prune).
  - It pauses off-screen (its own IntersectionObserver), stops with reduced motion, and can be dragged. It loads `client:idle`.
- **ScrollReveal** (`https://reactbits.dev/r/ScrollReveal-TS-TW`): the vision statement.
  - Changes: the default `my-5`, `text-[clamp(...)]` and `font-semibold` classes are removed, so the heading uses KINDA `.h1`; added `id`.
  - Props: mode `enter` (plays once, no half-faded word left behind for contrast), no rotation, blur 3 px, base opacity 0.15.
  - Loads `client:visible` with a 300 px margin.
- **Magnet** (`https://reactbits.dev/r/Magnet-TS-TW`): the contact pill.
  - Shipped as is. Props: padding 90, strength 4, max 14 px.
  - Still on touch and with reduced motion.

GSAP SplitText (the engine of React Bits' SplitText) does the title reveals in the page script, not as a React island, so the hero H1 (the LCP) never waits for React. This code was reused from WEB-045's `src/motion/scroll.ts`.

## Motion (few moves)

- **Hero timeline:** badge drops in, then H1 lines rise out of their masks, then « grandir » is underlined, then the buttons rise. The logo is uncovered from below while the wave fades over it, then the étoiles pop. Afterwards the logo sinks slower than the page.
- **Titles:** masked lines, once.
- **Blocks:** rise and fade in batches (timeline content, figure, bento cells, FAQ rows, contact panel).
- **Timeline beam:** scrubbed with the scroll.
- **Wiring:** Lenis drives ScrollTrigger on the GSAP ticker (one rAF).
- **Reduced motion:** no Lenis, nothing split or hidden, marks drawn, beam full.
- **No JS:** everything is readable (checked).

## Dependencies added (shipped sizes from `dist/_astro`, raw / gzip)

| Package | Version | Shipped | When |
|---|---|---|---|
| gsap (core + ScrollTrigger + SplitText) | 3.15.1 | 110.7 / 42.8 KB chunk | page script, deferred |
| react + react-dom | 19.3.1 | 207.4 / 64.0 KB (client) + 7.7 / 3.0 (react) | when the first island hydrates (hero wave, at idle) |
| @astrojs/react | 7.1.9 | build only | — |
| tailwindcss + @tailwindcss/vite | 4.3.5 | build only; only the used utilities are inlined in the page CSS | — |
| @types/react, @types/react-dom | dev | — | — |
| React Bits (copied source) | — | CurvedLoop 3.2 KB, ScrollReveal 2.2 KB, Magnet 1.9 KB gzip | with their island |

Not added: framer-motion/motion (the Aceternity beam was ported to GSAP), Radix, Lucide, shadcn `ui/*`. The page script (Lenis, top bar, FAQ, footer, motion) is 10.0 KB gzip. The page HTML with inlined CSS is 26.2 KB gzip. No fonts other than local Archivo Narrow. No runtime request leaves localhost (checked).

## Checks (2026-12-10, preview on port 4447)

- `npm run build`: green. There is no typecheck script in the repo (`astro check` needs `@astrojs/check`, not installed).
- `node tests/redesign-e2e.mjs http://localhost:4447`:
  - Shown failing first with `--break` (12 FAIL).
  - Then all pass at 375 / 768 / 1440: no overflow, no console errors, axe serious/critical 0, targets ≥ 24 px, no-JS headings visible.
  - `tests/screenshots` restored.
- `node tests/web-046-shots.mjs`: all pass:
  - no console errors;
  - no request leaves localhost;
  - no canvas or pixel element outside `#lilt`;
  - 3 marks;
  - nothing left hidden after scrolling;
  - reduced motion: nothing hidden or split;
  - no-JS: nothing hidden.
- Lighthouse mobile (`lighthouse-mobile.json`): performance 97, accessibility 100, best practices 100, LCP 2.4 s, CLS 0.008, TBT 0 ms. SEO 69 is the existing `noindex` preview meta.

## Assets KINDA doesn't have yet (each section works without them; no stock, no placeholder)

| Where | What it should show | Format / size |
|---|---|---|
| Hero, behind/around the logo | A 3D render of the KINDA bubble logo and the étoile, pâle on the rose studio backdrop, soft studio light, the camera slightly below. It could replace the flat SVG logo at the bottom of the hero | Blender render, PNG with alpha → AVIF/WebP, 2400 × 1100 px (desktop) and 1200 × 900 (phone crop) |
| Vision, right column (block's image square) | Théo, Tiphaine and Kévin in the pink studio, on or around the pink armchair | Photo, AVIF/WebP 1600 × 1600 (square), plus a 4:5 crop for phones |
| Trois temps, one visual per step | Aujourd'hui: a Kinda News post or story mock on a phone in rose. Bientôt: Mini Lilt as a 3D object (not pixel: pixels stay in the plugin block). Demain: a crowd or stage still from an electro event in rose grading | 3 images, AVIF/WebP 1200 × 900 (4:3); or Blender renders on the rose-100 background |
| Principles bento, the two wide cells | Wide cell 01: a 3D étoile or licorne; wide cell 04: a scene still (studio, festival). The narrow rose cells stay type only | Blender PNG with alpha → AVIF/WebP, 1400 × 700 (2:1) |
| Statement, next to 82,6 % | The licorne as a 3D render (replacing the outline PNG) | PNG with alpha → WebP, 600 × 660 |
| Contact panel | The pink armchair, empty, as an invitation | Photo or render, AVIF/WebP 1600 × 900, centred subject so it can sit behind the panel top |
| Share card (unchanged) | could later use the 3D logo render | 1200 × 630 PNG |

## Copy proposals (not used; for web-content)

- A short line under the hero H1 (hero1 has a paragraph slot). Candidate from existing copy: `site.description`. It was left out because it repeats the tagline.
- Footer: a heading for the link column (footer1 has titled columns). For example « Sur le site ». Not used.
- FAQ left column: one sentence under the heading (faq1 has a paragraph slot). For example « Une autre question ? Écris-nous. » Not used.
