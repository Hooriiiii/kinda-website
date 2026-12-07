# KINDA vitrine: redesign spec (one page, on the Elias Vent base)

- Author: web-art-director · 2026-12-07 · for web-design-engineer (implementable in one pass, § 7)
- Status: **proposal**. Tiphaine (art director) and Théo decide.
- Binding inputs, newest first:
  1. **Scope**, Théo 2026-12-07: « Pour l'instant il faut rester simple car je n'ai pas beaucoup d'assets, il faut juste mettre en avant la vision. Site vitrine. » This means **one page** that carries the vision, built from type and brand components, with at most one or two real visuals.
  2. **Brand**, Théo 2026-12-07: « il faut suivre le branding qui est mis en place dans le figma ». Source: `design/brand/brand-figma.md` + brandboard 01 / 06 / 07. The brand is **light**, headings are **Regular** with tight tracking, and **Surlignage** is the KINDA signature. Prune nuit is for rare dark surfaces only. This overrides the "night everywhere" reading of W-007; the lead should record it.
  3. **W-010** (Théo, 2026-12-07):
     - Contact is a **mailto link to `team.at.kinda@gmail.com`**, with no form.
     - The sourced figure `site.json.figure` (« 82,6 % des titres en ligne font moins de 1 000 écoutes », Cour des comptes, janvier 2025) goes on the page in **KINDA/Chiffre** with its source as a caption, supporting « Le talent ne manque pas. La place, si. ».
     - Kinda Mini is shown as **« Bientôt »**.
     - **Dancing Dead Records is not named.**
  4. W-005: partner entry point, so nothing internal. W-006: cool but simple, one signature, SEO first.
- Copy: this spec writes none. Text slots point to `src/content/site.json` (what the site renders) and `content/portail/vitrine.fr.md` (surlignage words, H1 variants, meta). Copy problems are listed in § 1.3 for web-content.

---

## 0. The idea in one line

**A pink studio in daylight, read like a manifesto:** large rose and pale flats, prune ink in Archivo Narrow Regular, the bubble logo and its stars. **One signature, the rose Surlignage behind the key words**, drawn in as you read. One real visual: the Kinda Mini « Lilt » interface, in the page's **only dark block**.

**Where the template's dark look stays, and why:** in **one block only**, the Kinda Mini band (§ 3.6). Lilt is a night interface and the brandboard (01 and 06) makes the Kinda Plugin LED / night look official. Everything else is light: topbar, hero, sections, contact, footer, 404.

---

## 1. Diagnosis (design/baseline/01…07 + code)

### 1.1 Reads as template
| Where | Problem |
|---|---|
| 01 hero | WebGL project carousel with RGB split. « Kinda Plugin » in 132 px **over a distorted image**, a round arrow button and a dash side bar. The real H1 (`site.tagline`) is 17 px text in `.hero-bottom`, so the hierarchy is upside down. The topbar shows the word "KINDA" in plain text, not the logo. |
| 02 manifeste | The logo PNG blown up behind the text with a scrim. 15 px rose-100 text over rose-500 strokes (about 1.8:1) fails AA. |
| 03 où on va | Template "Awards" list with an image hover cursor. « AUJOURD'HUI » repeats on every row. |
| 04 principes | **English heading still hardcoded** in `Principles.astro` (« Here are 4 principles you can always expect from me »), even though `site.json` now has `ui.principlesHeading`. Lucide icons, icon + title + text cards, content hidden on a 3D flip over glow PNGs. |
| 05 galerie | Orbit gallery: 3,200 px of pinned scroll cycling six images and glow blobs. No information. |
| 06 contact | **The form is fake.** `src/scripts/fx/contact.ts` never sends; after 1.2 s it shows « Thank you » (English). A partner would believe the message left. **This is a blocker.** |
| 07 footer | WebGL shader in orange / violet / **indigo** (`--c1…--c5`). That is a decorative gradient and the anti-template violet-blue. The giant "KINDA" is typed in Bold instead of the real logo. A green "available" dot is off-charter. |

### 1.2 Off-brand or broken
- The whole site is prune nuit, but the brand is light (rose-50 / rose-100 / rose-500, prune ink, mauve for discreet text).
- Headings use weight 600. The KINDA/* styles are Regular, −3 % / −1.5 % tracking.
- No brand component appears (logo SVG, Étoile, Surlignage, Étiquette, Carte, Licorne), although all are in `public/brand/`.
- The pages are very long. Carousel (n × 75 vh) + Services (3,600 px) + Gallery (3,200 px) are pinned zones, so a phone visitor scrolls more than 10 screens of motion.
- Three WebGL contexts (carousel, orbit's companion shader, footer) on a brand page hurt LCP and battery.
- Mobile body text uses `letter-spacing: -0.03em` on a narrow face.
- Menu, x and arrow icons are Lucide (`Icon.astro`).
- Two different Kinda Mini interfaces are used (`kinda-mini.png` Lilt « MINI-VOX », and `pixel-rose.png` an older light UI).
- `contact@kinda.example` is a visible placeholder address.

### 1.3 Copy flags (web-content)
1. The hero H1 variant and the surlignage words are Théo's choice (`vitrine.fr.md`, hero-variants). The spec works with A (in place).
2. **Five walls → five branches** needs one short "mur" label per branch. Today the walls live only in `src/content/projects/kinda.md` (`challenge`: technique, visibilité, sortie, réseau, scène) and the branches in `site.json.services` (Créer, Être vu, Sortir, Se rencontrer, Jouer). Proposal: add a field `wall` to each `services` item. The pairing must be checked against the Notion source.
3. If the one-page nav switches to anchors, it needs anchor labels (§ 3.1). `nav` / `footerNav` still point to `/projects/*`.
4. `email` must become `team.at.kinda@gmail.com` (W-010), replacing `contact@kinda.example`.
5. « Dont les premiers payants, choisis avec les producteurs »: probably acceptable now, but run the W-005 check (it touches the purchase-intent test).
6. **`faq[2].a` names « Dancing Dead Records »** (« il a fondé le label Dancing Dead Records »). W-010 says it is not named, so it must be rewritten.
7. Kinda Mini must read « Bientôt » (W-010). The `year: "Gratuit"` / `overview` (« Gratuit, sans compte, sans carte ») in `projects/kinda-mini.md` and the `awards` row « KINDA MINI · AUJOURD'HUI » must agree with it. Web-content decides the wording.

---

## 2. Page structure

### 2.1 Surfaces

| Surface | Background | Text | Discreet text | Signs |
|---|---|---|---|---|
| `pale` | rose-50 #FFF7FA | prune-900 #3A0F26 (15.6:1) | mauve-500 #7A5468 (6.04:1) | logo rose, Surlignage rose-500 bar, Étiquettes, rose-700 for ordinals ≥ 24 px (3.96:1) |
| `soft` | rose-100 #FEDCEC | prune-900 (13.1:1) | mauve-500 (5.05:1) | Surlignage rose-500 bar |
| `rose` | rose-500 #FD8BC3 | prune-900 (7.57:1) | prune-900 only (mauve 2.93:1 fails) | logo pâle, Étoiles pâle, Licorne pâle, Surlignage rose-50 bar |
| `night` | prune-950 #2A0A1B | rose-50 (17.2:1) / rose-100 (14.4:1) | rose-100 | Lilt image only. **One block on the whole site** |

Never: rose-500 text (2.06:1 on pale), rose-50 text on rose-500 (2.06:1), mauve on rose-500, shadows, gradients.

**Brandboard adaptations for WCAG AA (Tiphaine to approve):**
- Surlignage, Carte Pleine and filled Étiquette carry **prune text** where the brandboard shows pale text.
- Carte Contour carries prune text where the brandboard shows rose text.

### 2.2 The one page `/`: order, surface, source component

| # | Section (anchor) | Surface | From template | Content source (`site.json`) |
|---|---|---|---|---|
| 1 | Hero (`#top`) | `rose` | `Hero.astro` **rewritten** (carousel removed) | `tagline` (H1), surlignage words from vitrine.fr.md |
| 2 | Ticker band | `rose` (continues hero) | `Ticker.astro` **kept**, restyled | `ticker` |
| 3 | Mission (`#vision`) | `pale` | `About.astro` **rebuilt** (no image) | `about.statement`, `about.bio` |
| 4 | Five walls → five branches (`#branches`) | `soft` | `Services.astro` **kept as text-only switcher** | `services` (+ `wall`, § 1.3 item 2) |
| 5 | Aujourd'hui / Demain (`#ou-on-va`) | `pale` | `Awards.astro` **kept**, previews removed | `awards` |
| 6 | Kinda Mini band | `night` | new `MiniBand.astro` (the only real visual) | `projects/kinda-mini.md` `overview`, `heroAlt` |
| 7 | Statement + figure | `rose` | `Gallery.astro` **rebuilt** (orbit removed) | `gallery.heading` + `headingMuted`, `figure` (W-010) |
| 8 | Principes (`#principes`) | `pale` | `Principles.astro` **rebuilt** (typographic list) | `ui.principlesHeading`, `principles` |
| 9 | Questions (`#questions`) | `soft` | `FAQ.astro` **kept** | `faq` |
| 10 | Contact (`#contact`) | `pale` | `Contact.astro` **rebuilt** (mailto, no form) | `contact`, `email`, `socials` |
| 11 | Footer | `rose` | `Footer.astro` **rebuilt** (no shader) | `name`, `year`, `socials` |

Target length: about 9 screens on a 390 px phone, with only one pinned zone (desktop only, § 3.4).

### 2.3 Project subpages: **drop them for now**
- Reasons: they need imagery we do not have, they repeat the home page, and four thin pages hurt SEO (duplicate, thin content) more than they help.
- **Do:** remove `src/pages/projects/[slug].astro` from the build (delete the route; keep `src/content/projects/*.md` as the content source). Remove `/projects/*` from `nav` / `footerNav` (web-content, § 1.3 item 3) and from the sitemap. Kinda Plugin and Kinda News rows on the home link to `#ou-on-va`. Kinda News also links out to Instagram.
- **Kinda Mini download page** (brief priority 2) is **not** part of this vitrine. It comes back as its own item when the installer and the email list exist (Théo's accounts). It will reuse the `night` band and the `pale` surface defined here.
- 404 stays: `pale`, `licorne-contour-pale`? No, that is invisible on pale. Use `licorne-rose.png` at 200 px, the H1 + text from `ui.notFound`, and one pill back home. The image ring (`nf-ring`) is cut.

---

## 3. Section spec

Grid: 12 columns. Container 1240 px max. Outer padding 20 / 32 / 48 px (≤ 809 / ≤ 1199 / above). Gutter 16 / 24 / 32 px. Section padding `--space-section`. Text max 62 ch. Type tokens in § 4.

### 3.1 Topbar
- A solid `pale` bar, 64 px (56 px mobile), with a 1 px `--line` bottom border, `position: sticky`.
- Left: inline `public/brand/logo-kinda-rose.svg`, height 28 px, with `<title>KINDA</title>`, linked to `#top`.
- Right: anchor links (`#vision`, `#branches`, `#ou-on-va`, `#principes`) in `--t-ui-acc` mauve, plus « Écrire à KINDA » as a ghost pill (36 px) to `#contact`. Labels come from web-content.
- The current section is prune + a 2 px underline, driven by IntersectionObserver. Not colour alone.
- Mobile: the words « Menu » / « Fermer » (from `ui.menu`, shortened by web-content if needed) replace the Lucide icons. The open panel is `pale`, links in `--t-h2`.
- Motion: **keep** the spring hide/show (`fx/topbar.ts`) and the panel transition.

### 3.2 Hero (`rose`)
- H1 = `site.tagline` in `--t-display` prune, columns 1–9 desktop. `<mark class="surlignage">` around « grandir » and « qui émergent » (vitrine.fr.md), rose-50 bar.
- Below it, 40 px gap: primary pill « Écrire à KINDA » → `mailto:` + a ghost pill « Voir la vision » → `#vision`. Labels from web-content; the first exists as `contact.label`.
- `logo-kinda-pale.svg` very large (78 vw, max 1180 px), inline, `aria-hidden`, anchored bottom-right and bleeding about 12 % off the right edge and into the ticker (brandboard 06 event visual). On mobile, 120 vw centred under the text. **The text never sits on the logo.**
- 4–6 `etoile-pale.svg` stars, 18–44 px, rotated −20°…+25°, in the empty corners, `aria-hidden`.
- Height `min(100svh − 64px, 900px)`, minimum 560 px. LCP = the H1 text; no image request in the hero.
- Motion: H1 words reveal with the template's **ScrollWords** on load (kept, see § 3.12), then the surlignage bars draw. The stars float (translateY ±6 px, 7–11 s alternate, `--ease-soft`). Everything is static under reduced motion.

### 3.3 Ticker band (`rose`)
- **Keep** `Ticker.astro` and its CSS animation (48 s).
- Text in `--t-h2` (not 90 px), prune, **opacity 1** (the template's 0.2 is decorative grey).
- Replace « · » separators with an inline `etoile-pale.svg` at 0.6 em. Web-content can keep the dots in `site.json`; the component splits on « · ».
- Top border 1.5 px prune at 15 % opacity. `aria-hidden` (as now). Paused under reduced motion (as now).

### 3.4 Five walls → five branches (`soft`)
- **Keep the Services switcher, image removed.** Left: the five branch names (`services[].name`) in `--t-h1`. The inactive ones are mauve (5.05:1 on soft); the active one is prune with a surlignage bar (so the active state is not colour alone).
- Right, in place of the image: one **Carte Pleine** (rose-500, prune text, `--radius-card`, padding 32 px, no shadow) containing:
  - an Étiquette (« Aujourd'hui » filled, or « Demain » outline), taken from `captions[0]` (« Kinda Plugin · aujourd'hui »);
  - the **wall** in `--t-label` uppercase (« LE MUR : LA TECHNIQUE », new `wall` field, § 1.3);
  - `captions[1]` in `--t-h2`;
  - `captions[2]` in `--t-corps`.
- Counter « 01 / 05 » in `--t-ui-cap` mauve, and the progress bar (2 px track `--line`, fill prune).
- Heading above: an H2 from web-content (the gap needs an H2 for SEO, e.g. built from `kinda.md` challenge). **[copy needed]**
- Scroll length: `--n × 60vh` (not 3,600 px). **Pinned on ≥ 810 px only.** Below that, no pin: the five items stack as five Cartes, each with its name as an H3 above it.
- Motion: **keep** the fill width spring and the caption fade (`fx/services.ts`). Delete the image cross-fade code.

### 3.5 Aujourd'hui / Demain (`pale`)
- H2 « Où on va » (`ScrollWords`, text already in `Awards.astro`) with surlignage on « on va ».
- **Keep** the row list and the active-row gap tightening.
- Replace the `year` column with an **Étiquette**: « Aujourd'hui » filled rose-500 / prune text, « Demain » outline rose-500 / prune text. Text plus style, never colour alone.
- Titles in `--t-ui-l`, sentence case. The current uppercase `project` strings stay as written; the case is set in CSS with `text-transform: none`, so web-content may lowercase them.
- Lines in body mauve.
- **Delete** `.award-preview`, `.award-cursor` and the `cover` usage (the data can stay).
- A `licorne-rose.png` at 220 px sits in columns 10–12 beside the "Demain" rows, `aria-hidden`, desktop only.

### 3.6 Kinda Mini band (`night`, the only dark block, the one real visual)
- A full-bleed prune-950 band. Left (columns 1–5):
  - Étiquettes outline « Kinda Plugin » (rose-500 border, rose-50 text) and **filled « Bientôt »** (rose-500 fill, prune-950 text, 8.35:1) (W-010);
  - H2 `title` « Kinda Mini » in `--t-h2` rose-50;
  - `overview` in `--t-corps` rose-100;
  - the format line from `timeline` only (« macOS · VST3 et AU ») in `--t-label` uppercase rose-100, the Lilt way. `year: "Gratuit"` is not shown until web-content aligns the copy with « Bientôt » (§ 1.3 item 7).
- Right (columns 6–12): `public/kinda/kinda-mini.png` at native ratio (1200 × 818), `alt` = `coverAlt`. The PNG's own prune vignette blends into the band, so no re-export is needed. `loading="lazy"`, `width`/`height` set.
- **No download button** until the download exists (§ 2.3).
- No LED canvas, no glow added in CSS.
- Motion: the image fades up (opacity 0 → 1, translateY 16 px → 0, 0.8 s `--ease-out`) via the template's ScrollFade.

### 3.7 Statement (`rose`)
- `gallery.heading` + `gallery.headingMuted` (« Le talent ne manque pas. La place, si. ») in `--t-display`, prune, centred, columns 2–11.
- **No muted half:** mauve fails on rose. Instead, surlignage rose-50 on « La place » (vitrine.fr.md).
- **The figure (W-010), directly under the statement, as its proof:**
  - A `<figure>` centred in columns 3–10, 48 px below the statement.
  - The number « 82,6 % » in **`--t-chiffre` (KINDA/Chiffre 130/136, −3 %, Regular)**, prune, on the rose flat (7.57:1). No surlignage on the number: it is the one surlignage-free heading.
  - The rest of the sentence (« des titres en ligne font moins de 1 000 écoutes ») in `--t-corps` prune.
  - The `<figcaption>` carries the source « Cour des comptes, janvier 2025 » in `--t-ui-cap` prune, preceded by « Source : ». If `figure` has a URL, the source is a link (underlined).
  - The number and sentence must render from `site.json.figure` exactly as written. The component splits number / sentence only if web-content provides them as two fields; otherwise it shows the whole sentence in `--t-h2` and the number is not enlarged. **[web-content: provide `figure.value` and `figure.label`]**
  - The figure carries a date (janvier 2025). That is the source date, allowed by W-005 (it is not planning).
  - Mobile: `--t-chiffre` scales down to 72 px (token below).
- 3–5 `etoile-pale` + one `licorne-contour-pale.png` at 180 px, `aria-hidden`. Keep the stars clear of the number.
- Height: auto, about 100 vh desktop with the figure.
- Motion: **ScrollWords** (kept) on the statement, then the surlignage draw. Then the number **counts up** from 0 to 82,6, 1.2 s `--ease-out`, once, when it enters the viewport (the idea of kinda-ecran scene 13 « Chiffres »). The final value is in the HTML from the start (SEO, no-JS), and the count is skipped under reduced motion. Use a `,` decimal separator (fr-FR).
- Delete the orbit (`og-*`, `orbit.ts`, `fx/gallery.ts`).

### 3.8 Principes (`pale`)
- H2 = `ui.principlesHeading` (**fix:** `Principles.astro` must read it, not the hardcoded English), surlignage « tient ».
- **Typographic list, no cards.** Four rows split by 1 px `--line`. Each row: the ordinal « 01 »…« 04 » in `--t-ui-l` rose-700 (large text, 3.96:1), the title in `--t-h2` prune, the description in `--t-corps` prune. Two columns on desktop (title left in columns 1–6, description in columns 7–12), stacked on mobile.
- Delete: icons, the flip, the glow images.
- Motion: rows fade up with a stagger of 80 ms.

### 3.9 Questions (`soft`)
- **Keep** the FAQ accordion (`fx/faq.ts`). Questions in `--t-legende` prune, answers in `--t-body`. The toggle becomes the « + » glyph (`--t-h2`), rotating 45° when open. The open state is also given by `aria-expanded`.
- Add `FAQPage` JSON-LD from `site.faq` (SEO).

### 3.10 Contact (`pale`)
- Left:
  - H2 `contact.heading` with surlignage « y croient »;
  - `contact.text` in `--t-corps`;
  - the primary pill **`mailto:team.at.kinda@gmail.com`** (from `site.email`, W-010), labelled `contact.label`, sentence case in CSS;
  - under the pill, the address itself as visible, selectable text in `--t-ui-acc` prune, so it can be copied when no mail client is set up.
- The hero pill and the footer use the same `site.email`. No form, anywhere.
- Right: `socials` as plain links (`--t-ui-acc` prune, underline) each with an Étiquette outline « Instagram ».
- **Remove the form and `fx/contact.ts`.** It is fake (§ 1.1), and a real sending form needs Théo and a service.

### 3.11 Footer (`rose`)
- **Default (recommended):** flat rose-500. Top row: the email as a link, `socials`, and the anchor nav in `--t-ui-acc` prune. Then **`logo-kinda-pale.svg` full container width**, bleeding about 15 % off the bottom (brandboard 06 square format), `aria-hidden` (the name is already in the topbar). Bottom: « © {year} KINDA » in `--t-ui-cap` prune.
- Delete the shader, the fade, the typed wordmark and the green dot (« Ouvert aux partenariats » stays as text if web-content wants it).
- **Option for Tiphaine / Théo only:** keep `shader.ts` recoloured to rose-50 / rose-100 / rose-500 / rose-700 behind the logo, slowed to half speed. **This fails anti-template rule 5 (decorative gradient)** and adds a WebGL context. It needs an explicit waiver; not built by default.

### 3.12 Motion: keep / cut

| Kept (needs no image) | Cut |
|---|---|
| Lenis smooth scroll | WebGL hero carousel (`carousel.ts`, its shader) |
| Topbar spring hide/show | Award hover image cursor + previews |
| **ScrollWords** on hero H1, Statement and section H2s (as now) | Gallery orbit + `og-glow` |
| ScrollFade on blocks | Services image cross-fade (switcher kept) |
| Ticker | Principle 3D flip + per-principle images |
| Services switcher (text-only, pinned ≥ 810 px) | About parallax + scrim |
| Award active-row tightening | Footer shader + fade (default) |
| FAQ accordion | 404 image ring |

**New, the signature:** the **surlignage draw**. Once the ScrollWords reveal of a heading finishes (or at 0.6 intersection for non-ScrollWords text), `mark.surlignage::before` goes `scaleX(0 → 1)` from the left, 0.6 s `--ease-out`, once. Under reduced motion the bar is already drawn and the words are already visible.

---

## 4. Tokens (`src/styles/global.css`)

Replace the top `:root` block. During the pass, the old names (`--white`, `--grey`, `--black`, `--white-60`…) are re-pointed to the pale values below so untouched rules do not go dark. Then delete them.

```css
:root {
  /* Charter primitives (Figma « KINDA · Couleurs ») */
  --rose-50:  #fff7fa;  /* content backgrounds; text/logo on rose */
  --rose-100: #fedcec;  /* secondary backgrounds */
  --rose-500: #fd8bc3;  /* impact flats, surlignage, signs. NEVER text */
  --rose-700: #d6438b;  /* ordinals/titles >= 24px on pale only */
  --prune-900:#3a0f26;  /* all text */
  --prune-950:#2a0a1b;  /* the single night block */
  --mauve-500:#7a5468;  /* nav, discreet text (pale/soft only) */

  /* Surface defaults (= pale) */
  --bg: var(--rose-50); --ink: var(--prune-900); --ink-muted: var(--mauve-500);
  --mark: var(--rose-500); --line: rgba(58, 15, 38, 0.14); --focus: var(--prune-900);
  --btn-bg: var(--prune-900); --btn-ink: var(--rose-50);

  /* Type: Archivo Narrow, KINDA/* styles, Regular unless stated; fluid 375 -> 1440 px */
  --font: "Archivo Narrow", "Arial Narrow", sans-serif;
  --t-chiffre: 400 clamp(72px, 51.5px + 5.446vw, 130px) / 1.05 var(--font); /* KINDA/Chiffre 130/136, -3% */
  --t-display: 400 clamp(48px, 33.9px + 3.756vw, 88px) / 1.09 var(--font);  /* KINDA/Display 88/96, -3% */
  --t-h1:      400 clamp(40px, 28.7px + 3.005vw, 72px) / 1.11 var(--font);  /* KINDA/H1 72/80, -3% */
  --t-h2:      400 clamp(30px, 24.4px + 1.502vw, 46px) / 1.22 var(--font);  /* KINDA/H2 46/56, -1.5% */
  --t-ui-l:    400 clamp(26px, 21.1px + 1.315vw, 40px) / 1.15 var(--font);  /* Console L 40/46 -> M 26/32 */
  --t-corps:   400 clamp(20px, 16.5px + 0.939vw, 30px) / 1.33 var(--font);  /* KINDA/Corps 30/40, -1% (lead) */
  --t-legende: 400 clamp(18px, 15.9px + 0.563vw, 24px) / 1.33 var(--font);  /* KINDA/Légende 24/32 */
  --t-body:    400 18px / 1.55 var(--font);  /* running text; DERIVED, not a Figma style: Tiphaine to confirm */
  --t-ui-acc:  600 15px / 1.33 var(--font);  /* Console accent SemiBold 15/20: nav, buttons, links */
  --t-ui-cap:  400 13px / 1.38 var(--font);  /* Console légende 13/18 */
  --t-label:   500 12px / 1.33 var(--font);  /* Console libellé Medium 12/16, uppercase */
  --tr-chiffre: -0.03em; --tr-display: -0.03em; --tr-h1: -0.03em; --tr-h2: -0.015em; --tr-corps: -0.01em; --tr-label: 0.05em;

  /* Space, radius, motion */
  --s-1: 4px; --s-2: 8px; --s-3: 12px; --s-4: 16px; --s-5: 24px; --s-6: 32px; --s-7: 48px; --s-8: 64px; --s-9: 96px;
  --space-section: clamp(72px, 48px + 6.4vw, 144px);
  --radius-card: 8px;   /* Bloc/Carte, read on brandboard 07; confirm in Figma */
  --radius-pill: 999px; /* Étiquette, buttons */
  --border: 1.5px;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.44, 0, 0.56, 1);
  --ease-soft: cubic-bezier(0.45, 0, 0.55, 1);
}
@media (max-width: 809px) { :root { --t-body: 400 17px / 1.55 var(--font); } }

[data-surface="pale"]  { --bg: var(--rose-50);  --ink: var(--prune-900); --ink-muted: var(--mauve-500); --mark: var(--rose-500); }
[data-surface="soft"]  { --bg: var(--rose-100); --ink: var(--prune-900); --ink-muted: var(--mauve-500); --mark: var(--rose-500); }
[data-surface="rose"]  { --bg: var(--rose-500); --ink: var(--prune-900); --ink-muted: var(--prune-900); --mark: var(--rose-50); }
[data-surface="night"] { --bg: var(--prune-950); --ink: var(--rose-50); --ink-muted: var(--rose-100); --mark: var(--rose-500);
                         --line: rgba(254, 220, 236, 0.14); --focus: var(--rose-500); }
[data-surface] { background: var(--bg); color: var(--ink); }
```

Rules built on these tokens:
- `.h1/.h2/.h3/.h4` map to `--t-h1`, `--t-h2`, `--t-ui-l`, `--t-legende`, weight **400**, with their tracking. Color `var(--ink)`. `.body` → `--t-body`, `.caption` → `--t-ui-cap`, `.muted` → `--ink-muted`. Delete the mobile `letter-spacing: -0.03em`.
- `mark.surlignage`: `background: none; color: inherit; position: relative; isolation: isolate; padding: 0 .06em;` with `::before { content: ""; position: absolute; inset: .14em -.04em .06em; background: var(--mark); z-index: -1; transform-origin: left; transform: scaleX(var(--drawn, 1)); transition: transform .6s var(--ease-out); }`. Before drawing, set `--drawn: 0`.
- `.etiquette`: inline-flex, height 28 px, padding 0 12 px, `--t-label` uppercase `--tr-label`, `--radius-pill`, `border: var(--border) solid var(--rose-500)`, color `--ink`. `.etiquette--fill { background: var(--rose-500); color: var(--prune-900); }`.
- `.carte--pleine`: `background: var(--rose-500); color: var(--prune-900); border-radius: var(--radius-card); padding: var(--s-6);`. No shadow.
- `.btn`: 52 px high, padding 0 28 px, `--radius-pill`, `--btn-bg` / `--btn-ink`, `--t-ui-acc` at 17 px. Hover: the « → » moves 4 px + underline; the background does not change. `.btn--ghost`: transparent, `border: var(--border) solid var(--ink)`, color `--ink`.
- Focus: `outline: 2px solid var(--focus); outline-offset: 4px` on every interactive element.
- `html, body`: background `--rose-50`, color `--prune-900`. `::selection`: rose-500 bg, prune text. `Base.astro` theme-color `#fff7fa`.
- Delete: `--c1…--c5`, `--success`, and all of `.pc-*`, `.og-*`, `.pcard*`, `.award-preview`, `.award-cursor*`, `.services-image*`, `.about-media`, `.about-parallax`, `.about-scrim`, `.footer-shader`, `.footer-fade`, `.contact-card`, `.contact-avatar`, `.form`, `.input`, `.submit*`, `.nf-ring*`, `.project-*`, `.next-*`, `.round-btn`, `.store-card`.

---

## 5. Assets

Everything needed is already in the repo:
- `public/brand/logo-kinda-rose.svg`, `logo-kinda-pale.svg`, `etoile-pale.svg`, `licorne-rose.png`, `licorne-contour-pale.png`
- `public/kinda/kinda-mini.png` (the one real visual)

No placeholder images. Files that become unused and can be deleted at the end of the pass: `public/kinda/glow-1…4.png`, `plugin-led.png`, `pixel-rose.png`, `news.png`, `kinda.png`, `licorne.png`, `icon.png`. **Keep `kinda.png` while it is the og:image** in `Base.astro`. Better: a 1200 × 630 rose og image with the pâle logo, exported from brandboard 06 (optional, Tiphaine).

---

## 6. Anti-template check (this spec)

| # | Rule | Result | How |
|---|---|---|---|
| 1 | No Inter / system sans | **Pass** | Archivo Narrow, KINDA/* styles, Regular |
| 2 | No default Lucide / Heroicons | **Pass** | Principle icons gone. Menu uses words. Arrows are the « → » glyph. `Icon.astro` deleted |
| 3 | No indigo / violet-blue | **Pass** | `--c4`/`--c5` and the shader are removed |
| 4 | No icon + title + text card grids | **Pass** | Principles are a typographic list. The only Carte is the single switcher panel. Watch point: the mobile stack of five Cartes in § 3.4 has no icons and is a sequence, not a grid |
| 5 | No decorative gradients | **Pass** (default) | Shader, scrim, glow PNGs and og-glow removed. The rose-shader footer option **fails** and needs a waiver |
| 6 | No default rounded + drop shadows | **Pass** | Zero shadows. Radius only on the brand Carte (8 px) and the pills (brand Étiquette) |
| 7 | No lorem ipsum | **Pass** | All text comes from `site.json`. One missing H2 is marked [copy needed] |
| 8 | No number without a source | **Pass** | One figure only (82,6 %, W-010), always rendered with its `<figcaption>` source « Cour des comptes, janvier 2025 ». Ordinals and « 01 / 05 » are positions. « 1 000 écoutes » belongs to the same sourced sentence |
| 9 | No stock hero image | **Pass** | The hero is type + the KINDA logo + stars on the rose flat |

**W-005 / W-010:** the spec adds no planning, test phases or working metrics. « © 2026 » and the source date « janvier 2025 » are allowed. Kinda Mini is « Bientôt » with no date. Items 5–7 of § 1.3 need fixing in copy, including the Dancing Dead Records mention in the FAQ.

**Contrast:**

| Pair | Ratio |
|---|---|
| prune / rose-50 | 15.6 |
| prune / rose-100 | 13.1 |
| prune / rose-500 | 7.57 |
| mauve / rose-50 | 6.04 |
| mauve / rose-100 | 5.05 |
| rose-50 / prune-950 | 17.2 |
| rose-100 / prune-950 | 14.4 |
| rose-700 / rose-50 | 3.96 (≥ 24 px only) |

**No information by colour alone:** active switcher items carry a surlignage bar, today and tomorrow carry Étiquette words, the current nav item is underlined, and the accordion state is exposed through `aria-expanded`.

**SEO:** one visible H1 (hero), an H2 per section, the FAQPage JSON-LD, no text in images, three WebGL contexts removed, and LCP = the H1 text.

---

## 7. Change list (one pass, in this order)

1. **Tokens:** replace the `:root` block and add the `[data-surface]` rules, the type mapping (Regular), `.surlignage`, `.etiquette`, `.carte--pleine`, `.btn`, focus. Re-point the old aliases to pale values. Delete the dead rules (§ 4). Files: `src/styles/global.css`, `src/layouts/Base.astro` (theme-color).
2. **Page assembly:** set the § 2.2 order with `data-surface` and an anchor id on each section. Add `MiniBand`. Files: `src/pages/index.astro`.
3. **Topbar:** pale bar, logo SVG, anchor nav, current-section underline, text menu toggle. Files: `src/components/Topbar.astro`, `src/scripts/fx/topbar.ts`.
4. **Hero + ticker:** rewrite the hero (H1 tagline + surlignage, pills, pâle logo, stars). Restyle the ticker with star separators. Files: `src/components/sections/Hero.astro`, `src/components/sections/Ticker.astro`, `src/scripts/fx/hero.ts`. Delete `src/scripts/carousel.ts` and the hero part of `src/scripts/shader.ts`.
5. **Surlignage draw:** one observer for `mark.surlignage`, chained after ScrollWords, with reduced-motion support. Files: new `src/scripts/fx/surlignage.ts`, `src/components/ScrollWords.astro` (allow `<mark>` segments), `src/scripts/entry.ts`.
6. **Mission:** About without image, parallax or scrim. Files: `src/components/sections/About.astro`, `src/scripts/fx/about.ts`.
7. **Walls → branches:** Services switcher text-only, with the Carte Pleine panel, `--n × 60vh`, and no pin under 810 px. Files: `src/components/sections/Services.astro`, `src/scripts/fx/services.ts`. Needs the `wall` field from web-content (§ 1.3 item 2); until it lands, the wall line is not rendered.
8. **Aujourd'hui / Demain:** Étiquettes instead of the year column, no previews or cursor, Licorne. Files: `src/components/sections/Awards.astro`, `src/scripts/fx/awards.ts`.
9. **Kinda Mini band + Statement + figure:** new night band with `kinda-mini.png` and the « Bientôt » Étiquette, no download. Gallery becomes the statement + the `figure` block (KINDA/Chiffre, source caption, count-up), with no orbit. Files: new `src/components/sections/MiniBand.astro`, `src/components/sections/Gallery.astro`. Delete `src/scripts/orbit.ts` and `src/scripts/fx/gallery.ts`.
10. **Principes:** a typographic list that reads `site.ui.principlesHeading`, with no icons, flip or images. Files: `src/components/sections/Principles.astro`, `src/scripts/fx/principles.ts` (delete if empty).
11. **Questions + Contact:** restyle the FAQ and add its JSON-LD. Contact becomes mailto + social links, with the fake form removed. Files: `src/components/sections/FAQ.astro`, `src/components/sections/Contact.astro`, delete `src/scripts/fx/contact.ts`, `src/layouts/Base.astro` (JSON-LD slot).
12. **Footer + subpages + cleanup:** flat rose footer with the giant pâle logo. Delete `src/pages/projects/[slug].astro`. Restyle 404 (no ring). Delete `src/components/Icon.astro`, `src/components/ScrollRing.astro` and `src/scripts/fx/footer.ts` shader code once unused. Files: `src/components/sections/Footer.astro`, `src/pages/404.astro`, `src/scripts/entry.ts`.

Done when:
- one page, `/projects/*` gone;
- zero WebGL, zero Lucide paths, zero rose-500 text;
- one `night` block;
- every heading in Regular;
- zero `<form>`, and every contact link is `mailto:team.at.kinda@gmail.com`;
- the 82,6 % figure is always shown next to its source;
- `grep -ri "dancing dead" src/` returns nothing.
