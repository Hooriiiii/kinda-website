# Charter audit, 2026-12-08 (Arthur, web-art-director, read-only)

Score 7/10. CSS layer clean (all colours through tokens, Archivo Narrow, no shadows, no icon set). Points lost in canvas/raster: plugin drawing, LED scenes, og:image.

Major
- M1 Violet and off-palette colours in the Mini Lilt window, visible by default (Gloss SOFT sparkles #CDB8FF, #FFD3B8; particules.js:55-64, :133; ui.js:39 violet ramp for Character < 0 — note WEB-035 said it replaced the violet ramp, re-check). Plugin's own palette. Decision: (a) charter exception "the plugin window keeps the product palette" + on-palette default, or (b) map to rose/mauve for the site.
- M2 og:image public/kinda/kinda.png: rose logo on plum radial vignette — gradient, wrong logo colour. Export brandboard-06 format (pale logo on rose-500 flat) 1200×630. (S)
- M3 Four surlignages, budget three: hero « grandir », statement « La place », contact « y croient » + the rose plate behind MINI LILT in the LED Titre scene (scenes.js:110-119) and no-JS LedText mark. Drop the plate or a DOM mark. (S)
- M4 Three lockups of the product name in one block (LED Apparition, LED Titre, plugin header with #FFFFFF « Lilt » overlapping the logo). One lockup; #FFFFFF → rose-50; ask Tiphaine for a KINDA mini / Lilt lockup. (M)

Minor
- m1 Rose-500 used as LED text (tag line, plugin labels) — write the "LED signs may be rose-500" clause or switch to rose-100.
- m2 Hero rose block: ~10 étoiles at 1440 (3 decorative + logo + ticker separators) vs "max three per rose block". Ticker separators → « · ».
- m3 Plateau étoile 48/96 px vs the 24/44 rule.
- m4 Phone plateau LED letters read mauve (~3.2:1 estimated) instead of prune.
- m5 Ticker product names in capitals (KINDA NEWS, MINI LILT, KINDA PLUGIN) → sentence case.
- m6 Programme active verb SemiBold 26 not a KINDA/* style.
- m7 Untokenised LED derived tones (#160610, #070104, … knob gradient lilt-n3.js:114, color-mix black). Name them in a documented "LED derived" table.
- m8 Two LED screens back to back (plateau then night Lilt). Still frame while Lilt in view, or reorder.
- m9 Prune text on filled étiquettes / Carte Pleine (brandboard shows pale); étiquette used as Instagram link. Tiphaine's list.
- m10 Token hygiene: radius via space token; dead .mini-* and .carte--pleine rules; Base.astro hard-coded #fff7fa.

Hard-coded colours: CSS clean; scripts lilt/particules.js, ui.js, lilt-n3.js, controleur.ts:56, ecran/kit.js:23, ecran/plateau.js:15-16; raster public/kinda/kinda.png.

Extends the charter well (propose adding): surface system data-surface; surlignage geometry; étiquette status grammar (filled = today/soon, outline = tomorrow); the Bandeau / Invité lower-third; pixel dither seams; logo bleed supergraphic; rose-700 ordinals ≥ 24 px on pale; type glyphs instead of icons; one sourced figure with source line.
