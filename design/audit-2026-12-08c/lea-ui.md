# UI final check, 2026-12-08 (Léa, web-reviewer, read-only)

Score 8.0/10, no blockers. Hero 8.5 · Mission 8.5 · Cinq murs 7.0 (desk 8, phone 6) · Kinda Plugin LED 7.0 · Où on va 8.5 · Statement 9.0 · Principes 8.5 · Questions 8.0 · Contact 8.5 · Footer 8.0.
Charter in DOM clean: no rose-500 text, Archivo Narrow, étoiles 24/44, three DOM surlignages, no pixels outside #lilt.

Major
1. Cinq murs phone/tablet: panel names a card already hidden (~80 % of scroll) — services.ts:84 switch line vs fade :91. Pick the first card still mostly in view. (S)
2. Cinq murs desktop: verbs cross when scrolling back (is-up stays on the verb that left) — services.ts:41-42, global.css:410-413. Slide follows scroll direction. (S–M)
3. Kinda Plugin plugin scene unreadable on phone (335×258 in an 812 px block; labels ~3 LED rows) — scenes.js:364. Portrait: top half at 2×, slow pan, or 1:1 crop. (M)
4. Poster images show old LED copy (public/lilt/kinda-plugin-*) — regenerate from site.lilt.ecran; add a check. (S)
5. Charter (Théo): rose bar behind « POUR CEUX QUI » in the « but » scene = a 4th surlignage (scenes.js:167-173). Ask Théo or use a pixel underline. (S)

Minor
6. Verb sits ~31 px low (centred in the full panel incl. the 72 px under the bandeau) — global.css:398-403.
7. Outline of « demain » verbs too thin (0.016em) — use max(1.5px, 0.028em).
8. Kinda Plugin focus ring lost in the seams — LiltScreen.astro:150; rose-50 3 px frame inside the seams.
9. Programme: no hover state; ■ shifts the active number — global.css:431-443.
10. LED colours off charter: night #160610 not prune-950; « 124 BPM » rose-700 on night, 7 px, while plugin shows 120 BPM; Gloss presets lavender/violet/cyan — kit.js:23, scenes.js:259, particules.js:55-64.
Also: last phone bandeau stays at 80 % opacity; no hover on FAQ rows and footer links; eyebrow only on two sections; falling letters show through the top seam at 375.

Keep: LED type on the page grid; Cinq murs stage at 1440; charter discipline in the DOM.
