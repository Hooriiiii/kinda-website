# Motion and craft audit: KINDA vitrine (Inès)

Date 2026-12-08 · branch `proto/elias-vent` · dev server `localhost:4321` · read-only.
Captures in `design/audit-2026-12-08/ines/`. They are CDP screencast frames from headless Chrome (~45 fps), tiled into contact sheets, read left to right and top to bottom. The dark pill at the bottom centre of every frame is the Astro dev toolbar, not the site.
Scripts: `scratchpad/ines/` (`perf*.mjs` for frame timing and long tasks, `video.mjs` for the screencast, `sheet.py` for the contact sheets, `lilt.mjs` for the Lilt mockup cost).

---

## 1. Verdict: 5.5 / 10 on motion and finish

The bones are clean. There is one shared easing token set, a real spring for the topbar, rAF-throttled scroll work, a reduced-motion path that actually works (Lenis off, ticker paused, marks pre-drawn, count-up skipped), no long tasks while scrolling, and CLS of 0.0015 over the whole page.

The *feel* is still the template's: everything fades up out of a heavy blur, all of it scrubbed by scroll. The result is a page that often looks out of focus, not one that feels choreographed. The one signature, the surlignage, reads like a text selection on the rose surfaces, and it arrives last, after 2 s of blur. Transitions overlap and ghost (switcher, mobile menu), hovers are mostly instant toggles, and nothing on the page has a moment that only KINDA could have made. It is well engineered but not yet authored.

Measured facts used below:
- Scroll pass at 1440 × 900 (Lenis wheel, whole page, 11,787 px): p50 frame 16.7 ms, p95 16.8 ms. No long tasks unthrottled. At 4× CPU throttle: p99 33 ms, long tasks of 55 to 147 ms around y ≈ 4,860 to 4,990 (Mini band image decode area).
- CLS: 0.0015 total, of which 0.0014 comes from `.figure-value` during the count-up.
- LCP: `.hero-title` at 1.95 s (dev mode, unbundled).
- Lilt mockup `kinda-mini-motion/v2n3.html`: **2.54 s of script per 4.02 s (63 % of the main thread) on an unthrottled desktop**. At 4× throttle it runs at a locked 20 fps (50 ms frames) with the main thread 100 % busy. See § 4.

---

## 2. Motion inventory

| # | Animation | Trigger | Duration / stagger | Easing | Verdict |
|---|---|---|---|---|---|
| 1 | Hero H1 words (`.sw-load`) opacity 0→1, blur 14→0, y 0.12em→0 | page load (CSS) | 0.7 s each, 45 ms × 19 words → **1.51 s** | `--ease-out` (0.22,1,0.36,1) | Too long and too blurry. The CTAs and stars are fully visible from frame 0, so the page reads buttons first and the sentence second (`01-hero-load.jpg`). |
| 2 | Hero surlignage `::before` scaleX 0→1 | last word `animationend` (fallback 2.5 s) | 0.6 s, both marks **at once** | `--ease-out` | It is the signature, yet it lands at ~2.1 s, both bars draw together, and they render as white rectangles on rose, so it reads as a selection. |
| 3 | ScrollWords (`.sw`) opacity + blur 26→0 px | **scrubbed** by each word's top between 95 % and 52 % of vh | scroll-bound | cubic out | Worst offender. Text parks half-blurred whenever you stop scrolling (`04`, `08`, `09`, `10`). |
| 4 | ScrollFade (`.sf`) opacity, blur 14→0, y 14→0 | scrubbed, 102 % → 42 % vh | scroll-bound | smootherstep | Same problem. The bio paragraph and the Lilt image sit blurred for most of their approach (`04`, `07`). |
| 5 | Surlignage on ScrollWords headings | last word crosses 52 % vh | 0.6 s | `--ease-out` | Good chaining idea. It only works if the words were not stuck blurred. |
| 6 | Surlignage, plain text | IO 0.6 | 0.6 s | `--ease-out` | Fine. |
| 7 | Topbar hide/show | scroll direction after the hero | spring k 520 / c 42 / m 0.7 (ζ ≈ 1.1, ~0.25 s) | spring | The spring is good. Fading opacity to 0 at the same time as translating −120 px is redundant, and the scroll handler is not rAF-throttled (it reads layout on every scroll event). |
| 8 | Nav current link | IO band −45 % / −50 % | 0.2 s colour + border | `ease` | Correct, but generic. |
| 9 | Nav anchor click | click | **instant jump** (Lenis `anchors: false`) | n/a | Inconsistent with the smoothed wheel. |
| 10 | Mobile menu panel | button | 0.4 s opacity + y −8 px | `--ease-out` | Double exposure: the links float over the hero text for ~250 ms (`12b`). |
| 11 | Ticker | always | 48 s linear loop | linear | Speed is OK. Text and stars cross the pale logo; the pale stars vanish on it (`01`, `11`). |
| 12 | Stars `.float` | always | ±6 px, 7 to 11 s alternate | `--ease-soft` | Imperceptible (≈1.3 px/s). It reads as static. |
| 13 | Branches switcher: panel crossfade | scroll slice | 0.45 s opacity + y 12 px, in and out **simultaneously** | `--ease-out` | Ghosting: two cards' text visible on top of each other (`05`, row 3). |
| 14 | Branches: name surlignage | `is-active` | 0.6 s; outgoing bar retracts **to the left** while the new one draws | `--ease-out` | Two bars move at once with the same origin, so it feels mechanical. |
| 15 | Branches progress fill | step change | 0.5 s scaleX in **steps of 1/5** | `--ease-out` | Stepped, so it does not follow your scroll. |
| 16 | Roadmap row hover | hover/focus | 0.3 s **column-gap 80→48 px** | `--ease-in-out` | A layout animation: the whole text block slides 32 px left, which reads like a glitch (`06`). |
| 17 | Button hover | hover | arrow 4 px in 0.3 s; underline **instant** | `--ease-out` | Half-finished. No press state, and the ghost button only gets the underline (`03`). |
| 18 | `.text-link` hover | hover | thickness 1→2 px, instant | n/a | OK, generic. |
| 19 | Figure count-up 0 → 82,6 % | IO 0.6 | 1.2 s | cubic out | Starts while the heading above is still blurred (`08`, frame 3: « 3,0 % » under a blurred title). The width changes as it counts (CLS 0.0014). |
| 20 | FAQ open/close | click | 0.3 s grid-rows; « + » rotates 45° | `--ease-in-out` | Solid. Opening and closing share the same curve and speed, and the answer text does not fade. |
| 21 | Lenis | always | lerp 0.1, rAF loop forever | n/a | Fine default. Add anchors, and share one ticker. |
| 22 | Reduced motion | media query | everything static | n/a | **Well done.** Keep it. |

---

## 3. Ranked findings (15)

**1. Scrubbed blur leaves text parked out of focus.** `src/scripts/reveal.ts:19-35`
Evidence: `09-principles-faq.jpg` and `10-contact-footer-up.jpg`. « Quatre principes qu'on… » and « On construit KINDA avec… » stay blurred for more than 2 s while the visitor reads the block above. Anything resting in the bottom ~45 % of the viewport is unreadable. Scroll-scrubbing a *legibility* property is the root cause.
Fix: make reveals **one-shot and time-based**, never reversed. Use one IntersectionObserver (`rootMargin: "0px 0px -12% 0px"`, threshold 0) that adds `.is-in`. In CSS: words `opacity 0→1; translateY(0.35em)→0; filter blur(6px)→0`, 0.55 s `cubic-bezier(0.2, 0.7, 0.1, 1)`, stagger 22 ms per word, capped at 14 words, so 0.85 s maximum. Blocks: `opacity; translateY(20px)→0`, 0.7 s same curve, **no blur**. Keep scrubbing only for things that are not text (the progress bar, parallax).

**2. Blur is the house style, and it is the template's.** `src/styles/global.css:190-191`, `reveal.ts:25,34`
26 px on words, 14 px on blocks and on the only real image. In `07-mini-band.jpg` the Lilt UI arrives as a pink smear. Blur-in is the most recognisable "AI template" move of 2024 to 2026.
Fix: blur maximum 6 px, on the hero H1 only. Elsewhere use a mask reveal: lines slide up out of an `overflow: clip` line box (`translateY(105%)→0`, 0.7 s `cubic-bezier(0.16, 1, 0.3, 1)`, 60 ms per line). For the image, use a clip-path wipe (`inset(0 0 100% 0)→inset(0)`, 0.9 s `cubic-bezier(0.65, 0, 0.35, 1)`), or the LED boot from § 4.

**3. The surlignage reads as a text selection, and both hero marks fire together.** `global.css:137-147`, `fx/surlignage.ts:18-31`
Evidence: `01-hero-load.jpg` last row and `11-mobile-hero.png`. A pale rectangle covering 80 % of the line box (`inset: .14em … .06em`) behind prune text on rose is exactly what a browser selection looks like.
Fix: make it a marker stroke, not a box. `inset: 0.46em -0.06em 0.02em` (the lower ~55 %), `border-radius: 0.12em 0.2em 0.16em 0.1em`, and alternate `rotate(-0.6deg)` / `rotate(0.4deg)` with `:nth-of-type`. Animate `clip-path: inset(0 100% 0 0)→inset(0 0 0 0)` instead of `scaleX`, so the rounded ends never squash. Timing: 0.42 s `cubic-bezier(0.6, 0, 0.2, 1)`, a pen that accelerates and then plants. **Stagger the marks of one heading by 140 ms.** Multi-line safety: if a mark can wrap, switch to `background: linear-gradient(var(--mark),var(--mark)) no-repeat 0 88% / 0% 56%` animated to `100% 56%` with `box-decoration-break: clone`, because the absolute `::before` cannot follow line fragments.

**4. The hero takes 2.1 s to say its line, and the CTAs are there before the sentence.** `global.css:190`, `Hero.astro:25-28`
Fix (timeline from first paint):
- 0 ms: H1 words, 0.55 s each, 22 ms stagger, blur 6 px. All words done by ~0.97 s.
- 0.55 s: CTAs rise 12 px with opacity, 0.5 s, 70 ms apart.
- 0.80 s: mark 1 draws; 0.94 s: mark 2 draws (0.42 s each). The signature is complete by ~1.36 s.
- 0.6 s: the logo settles from `translateY(24px) scale(1.02)`, 1.1 s `cubic-bezier(0.16, 1, 0.3, 1)`.
- Stars pop in after the logo (scale 0→1, 0.5 s back-out `cubic-bezier(0.34, 1.56, 0.64, 1)`, 60 ms apart).
Keep the 2.5 s fallback, but key it off `document.fonts.ready`.

**5. The branches switcher ghosts.** `global.css:302-303, 297-300`; `fx/services.ts:26`
Evidence: `05-branches-pin.jpg` row 3, two cards' text superimposed.
Fix:
- Outgoing card: `opacity 0; translateY(-8px)`, 0.2 s `cubic-bezier(0.4, 0, 1, 1)`.
- Incoming card: `transition-delay: 0.12s`, 0.45 s `cubic-bezier(0.16, 1, 0.3, 1)` from `translateY(14px)`.
- Name bars: the outgoing bar retracts **toward the right** (`transform-origin: right`, 0.25 s), so the highlight visibly travels down the list. The incoming bar draws from the left after 80 ms.
- Progress: scrub `scaleX(p)` continuously from scroll progress, with no transition. Add five 1 px ticks at `i/n` so the steps still read.

**6. Anchor navigation jumps instantly.** `src/scripts/smooth-scroll.ts:7`
Lenis 1.3.26 ships `anchors` but it is `false` here, so the nav and « Voir la vision » teleport while the wheel glides. With the scrubbed reveals they also land on half-blurred text.
Fix: `new Lenis({ lerp: 0.1, anchors: { offset: -64, duration: 1.1, easing: (t) => 1 - Math.pow(2, -10 * t) } })`, plus `autoRaf: false` with one shared ticker (see 14).

**7. The count-up collides with the heading reveal, and the number changes width.** `src/scripts/fx/figure.ts:20-33`
Evidence: `08-statement-count.jpg` frame 3; CLS 0.0006 + 0.0008 from `figure-value`.
Fix: start the count when the statement's mark dispatches `drawn` (a CustomEvent from `surlignage.ts`) plus 120 ms. Use 1.4 s `1 - 2^(-10p)` (expo out, so the last digits tick slowly). Reserve the final width: stack the final value invisibly in the same grid cell (`display: grid` with both children at `grid-area: 1/1`, the hidden one `visibility: hidden`). Tabular-nums is already on.

**8. The roadmap hover is a layout animation that moves the text 32 px.** `global.css:316-321`
Evidence: `06-roadmap-hover.jpg`, where the title and copy jump left.
Fix: drop the `column-gap` transition. On hover/focus-within, translate only the text column `translateX(6px)` in 0.35 s `cubic-bezier(0.16, 1, 0.3, 1)`. Draw a 1.5 px prune rule along the row's bottom border (`scaleX 0→1` from the left, 0.4 s), and fill an outline Étiquette (background `transparent → var(--rose-100)` in 0.25 s). Under 1200 px: no hover effect.

**9. The mobile menu double-exposes.** `global.css:212-219`
Evidence: `12b-mobile-menu-open-seq.jpg` rows 2 and 3, with links and the H1 on top of each other for ~250 ms.
Fix: the panel is opaque from frame 1 and revealed by `clip-path: inset(0 0 100% 0) → inset(0)`, 0.5 s `cubic-bezier(0.7, 0, 0.2, 1)`. The links come in 0.18 s later, `translateY(28px)→0` + opacity, 0.5 s `cubic-bezier(0.16, 1, 0.3, 1)`, stagger 45 ms. Close: links fade 0.15 s, then the panel clips back up 0.35 s. Set `overscroll-behavior: contain` on the panel.

**10. Buttons are half-finished.** `global.css:165-178`
Evidence: `03-btn-hover.jpg`, where the underline pops on with no transition, and the ghost button barely reacts.
Fix (the spec keeps the background constant):
- Label underline as `background: linear-gradient(currentColor,currentColor) no-repeat 0 100% / 0% 1px`, animated to `100% 1px` in 0.3 s `cubic-bezier(0.6, 0, 0.2, 1)`; it retracts to the right on leave.
- Arrow: an exit/enter loop. Inside an `overflow: clip` 1em box, the arrow leaves `translateX(110%)` and re-enters from `-110%`, 0.36 s total.
- `:active { transform: scale(0.97) }` in 80 ms, release 0.25 s back-out.
- `:focus-visible` gets the same treatment as hover.

**11. Topbar: redundant fade and unthrottled layout reads.** `src/scripts/fx/topbar.ts:21-22, 67-85`
`onScroll` runs on every scroll event and calls `hero.getBoundingClientRect()`, which forces layout each time.
Fix: cache `heroBottom` on resize/ResizeObserver, and run the direction logic inside the existing `onScrollFrame`. Hide by `translateY(-100%)` only (drop the opacity). For the current-section indicator, slide one shared 2 px bar between links (`left/width` via `transform: translateX() scaleX()`, 0.45 s `cubic-bezier(0.16, 1, 0.3, 1)`) instead of fading borders.

**12. The stars are dead and the ticker fights the logo.** `global.css:255-256, 259-265`; `Hero.astro:13-19`
Fix: replace `.float` with scroll parallax, `translateY(scrollY × depth)` with depth 0.04 to 0.18 per star, written inside the shared ticker as transform only. Add a slow ±6° rotation on a 14 s loop. Ticker: give the band its own rose background (`background: var(--rose-500)`, z-index above the logo), so the logo dives *behind* it. Then the pale stars stay visible and the crossing reads as intended.

**13. Hard surface cut into and out of the night block.** `MiniBand.astro:16`
Evidence: `07-mini-band.jpg`, a straight pale→prune edge, then a straight prune→rose edge.
Fix: these are the two dither seams of § 4. It is the one place where a transition between surfaces should be authored.

**14. Render hygiene.** `global.css:186`; `reveal.ts:21-35`; `smooth-scroll.ts:9-13`
- `will-change: opacity, filter` stays on 57 words forever, which keeps 57 layers alive. Add it on `.is-animating` only and remove it on `transitionend`.
- The reveal loop interleaves `getBoundingClientRect` reads with style writes per element. Batch all reads, then all writes, and drop elements once they are settled.
- There are three rAF loops (Lenis, topbar spring, count-up), plus the Lilt loop to come. Use one `ticker.ts` that Lenis (`autoRaf: false`) and every effect subscribe to, and that idles when nothing is subscribed.

**15. FAQ: symmetric timing and no text choreography.** `global.css:379-384`
Fix: open 0.42 s `cubic-bezier(0.16, 1, 0.3, 1)`, close 0.26 s `cubic-bezier(0.4, 0, 1, 1)`. Fade the answer in with `opacity 0→1; translateY(6px)→0` over 0.3 s, 80 ms after it starts opening. When another item closes above the clicked one, scroll-compensate (`lenis.scrollTo(btn, { offset: -96, duration: 0.4 })`) so the row under the cursor does not jump.

---

## 4. How the Lilt pixel section should move

References: `kinda-mini-motion` (`src/app.js`, `src/matrice.js`, `src/versions/v2-n3.js`, `src/ui.js`) and `kinda-ecran` (`src/ecran.js` `fondu()`, `src/panneau.js`, scene 1 « Apparition »).

### 4.1 Layout and role
- Full-bleed `night` section, `min-height: 100svh`. Text on the left (5 columns); the live matrix on the right, inside a fixed `aspect-ratio: 456 / 352` box so CLS stays 0.
- **No pin.** The plugin is the show, and scroll must stay the visitor's.
- A static poster frame (exported LED frame, AVIF) sits in the box from the start. It covers no-JS, reduced motion and slow devices, and the canvas cross-fades over it (200 ms) once its first frame is drawn.

### 4.2 Entering: light page → LED screen
1. **Dither seam (scrubbed, cheap).** The top edge of the section is a 96 px band where prune LEDs eat the pale page through the 4 × 4 Bayer threshold of `kinda-ecran/src/ecran.js` `fondu()` (`bayer × 0.6 + diagonal × 0.4 > p`). Draw it on a strip canvas at 1/8 resolution with `image-rendering: pixelated` and LED cells matching the matrix pitch. `p` follows the section top from 100 % to 60 % of vh. It is redrawn only while `p` is in range: ≤ 0.3 ms per frame, transform-free, no blur.
2. **Panel boot (once, time-based).** When the box is 40 % visible:
   - 0 ms: the LED mask lights row by row from the top, 6 ms per row (352 rows → ~0.5 s, but use 2-row bands so it finishes in 0.35 s). The background field fades from 0 to its level at the same time.
   - 180 ms: the KINDA logo drops in with the « Apparition » bounce, 420 ms back-out `1 + 2.70158(t−1)³ + 1.70158(t−1)²` (`E.back` in `ui.js`).
   - 260 ms: the drops grow with the existing `ouverture` (`vitesseOuverture = 2.2`, ≈ 0.6 s, 0.1 stagger per drop).
   - The panel is complete at ~0.9 s.
   - The left text uses the § 3 reveal. The H2 mark draws **in LED steps**: `clip-path` animated with `steps(14, end)` over 0.42 s. It is the same gesture as the rest of the page, in the plugin's material.
   - The boot plays once per session; afterwards it is a 120 ms fade, as in `app.js:155-158`.

### 4.3 While on screen
- **Idle / autopilot.** The simulated voice (`son.js`) keeps the drops breathing (existing `sin(t × 1.3)`, ±3.5 %; drift `sin(0.4t)` / `cos(0.33t)`, ±2 LEDs). Every 4.5 s the autopilot demonstrates one control: Pitch sweeps +7 st over 1.2 s, holds 0.6 s, then returns over 0.9 s, `E.inOut`. Then Halo, then Stutter. A pixel-font caption under the panel names it (« PITCH +7 »). The autopilot stops on the first pointer or key interaction and resumes after 8 s idle.
- **Hover.** The pointer is a soft torch: LEDs within an 18-LED radius gain +12 % intensity (feed it into the existing background field, falloff `exp(-d²/2σ²)`). Over a drop: the existing ring and highlight, with an `ns-resize` cursor on fine pointers only.
- **Click/drag.** As in the mockup: values glide with `av += (v − av) × min(1, dt × 16)` (~60 ms time constant). Number pulse decays in 0.4 s (`pouls − dt × 2.5`). Ripple on release: 0.8 s life, 110 LED/s front.
- **Wheel.** Must **not** steal page scroll. `app.js` currently calls `preventDefault()` on any wheel over a drop. On the site, wheel adjusts a value only while the canvas has focus (after a click or Tab). Otherwise the event goes to Lenis.
- **Touch.** `touch-action: none` on the canvas (`styles.css`) would trap the page. Use `touch-action: pan-y`: tap selects a drop, horizontal drag adjusts it, and vertical movement scrolls the page.
- **Scroll velocity (subtle).** When Lenis `|velocity| > 25`, shift up to 3 random matrix rows by ±1 LED for one frame (« Signal rose » glitch, scene 5). No other coupling between scroll and plugin state.
- **Keyboard.** Keep the existing arrows-and-announce model and the pale focus ring.

### 4.4 Leaving: LED screen → light page
- The bottom edge uses the mirrored seam: rose LEDs dither upward into the prune, so the night is bracketed by two Bayer seams. Scrubbed from 40 % → 0 % of vh as the section exits.
- When the box leaves the viewport (IntersectionObserver `rootMargin: 200px`) or `document.hidden`, the loop stops and the last frame stays. It resumes without replaying the boot.

### 4.5 Reduced motion
- One static frame: the opened state, no breathing, no autopilot, no torch, no ripple, no glitch. Both seams are static dithered images.
- Interaction still works, with values applied instantly and no trails. Audio is never started.
- The mark is drawn from the start. The poster image can simply stay, with the canvas drawn on interaction only.

### 4.6 Performance budget (hard numbers)
The mockup as-is costs **~10.5 ms of JS per frame on an unthrottled desktop (63 % of the main thread)** and is **CPU-bound at 20 fps under a 4× throttle**. That would wreck Lenis scrolling on every laptop on battery. Budget for the site:

| Item | Budget |
|---|---|
| Main-thread script per frame (desktop) | ≤ 2 ms (all heavy work off-thread) |
| Matrix frame rate | 30 fps desktop, 24 fps when `hardwareConcurrency ≤ 4` or `deviceMemory ≤ 4`, 0 when offscreen or hidden |
| Lenis and page scroll | keep 60 fps p95 (16.8 ms) at 1× and ≤ 33 ms p99 at 4× (today's numbers) |
| JS payload | ≤ 40 KB gz, `import()` when the section is within one viewport |
| Canvas | DPR capped at 2; integer LED pitch; mask rebuilt on resize only |
| CLS | 0 (fixed aspect box + poster) |
| Long tasks | none > 50 ms at 1× during boot |

How to get there:
- Run the matrix in a **Worker with `OffscreenCanvas`** (`transferControlToOffscreen`). Pointer and key events are posted in; the main thread only forwards events.
- Compute the per-pixel background field (`v2-n3.js:136-139`, 160 k pixels per frame) at half resolution and upsample.
- Replace the full-size `ctx.filter = blur(pas × 0.9)` glow in `matrice.js:70-77` with the downscaled-copy glow from `kinda-ecran/src/panneau.js` (`petit`). It is far cheaper, and it avoids relying on `ctx.filter`, whose Safari support must be checked before shipping.
- Size the canvas from its container, not `innerHeight - 150` (`matrice.js:24`).

---

## 5. Three details that make people ask "who made this?"

1. **One marker, three materials.** The surlignage is the same stroke everywhere: a slightly tilted pen stroke on light pages (clip-path, 0.42 s, 140 ms between marks), a stepped LED fill inside the Lilt block (`steps(14)`), and the bar that travels down the branch names, retracting right as the next one draws from the left. Visitors learn the gesture in the hero and recognise it in every material.

2. **The page breaks into pixels to enter the plugin.** The two Bayer-dither seams around the night block, taken from kinda-ecran's own scene transition. The page does not cut to dark: the pale surface is eaten LED by LED, the panel boots row by row, the logo bounces in, and on the way out the rose dithers back up. Nobody else's template has this, because it comes from KINDA's own screen engine.

3. **A footer logo that is alive.** The giant pâle KINDA at the bottom is split into its letter paths (and the star). On fine pointers, each letter has a spring (k 180, c 14) that wobbles like jelly as the cursor passes, as in kinda-ecran « Respiration » (scale ±4 %, rotate ±3°). When the visitor reaches the true end of the page, the star does one 360° spin with a 0.7 s back-out and settles. Under reduced motion it stays still. It rewards finishing the page, and it is the brand's own shape doing the talking.

---

### Captures index
- `01-hero-load.jpg`: hero load, 100 ms steps, 0.2 → 2.6 s.
- `03-btn-hover.jpg`: primary then ghost hover, 100 ms steps (crop).
- `04-mission-scroll.jpg`: hero → mission; blur parking.
- `05-branches-pin.jpg`: pinned switcher, 300 ms steps; ghosting in row 3.
- `06-roadmap-hover.jpg`: column-gap hover shift.
- `07-mini-band.jpg`: hard edge in; blurred Lilt image.
- `08-statement-count.jpg`: count-up starting under a blurred heading.
- `09-principles-faq.jpg`, `10-contact-footer-up.jpg`: parked blur, FAQ, footer, topbar return.
- `11-mobile-hero.png`, `12-mobile-menu.png`, `12b-mobile-menu-open-seq.jpg`, `13-mobile-mini.png`: 390 × 844.
