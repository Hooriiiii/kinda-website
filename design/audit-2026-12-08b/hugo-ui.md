# Visual-finish audit, 2026-12-08 (Hugo, web-reviewer, read-only)

Score 6.8/10. Brand pieces well made (surlignage, LED objects, plateau, Lilt screen); the layout around them ~80 % finished: no common grid spine, seams half resolved, some spacing/size rules broken.
Per section: Hero 8 · Mission 6.5 · Plateau 7 desk / 6 phone · Mini Lilt 8 desk / 6 phone · Roadmap 6.5 · Statement + figure 8 · Principes 7.5 · FAQ 7 · Contact 6 · Footer 6.
Captures: scratchpad/audit-ui/.

1. Plateau LED: verb size jumps 3.5× (cap height CRÉER 49 LEDs vs SE RENCONTRER 14; mot.js:46-51 cadrer) and LEDs too fine (~3.2 px at 1440, 1.4 px at 375 vs ~8 px in Lilt). Cap scale at 5, two lines for long verbs; GW from box width (6–7 px desktop, 4 px phone). (M)
2. Top seam plateau → night reads as a hard cut (seam.ts:61-62, p = 0.85 at rest); bottom seam dissolves outside the reading zone. Rest both at p ≈ 0.5, scrub 100 %→25 % of viewport, no diagonal. (S)
3. No shared second column: 355 / 630 / 736 / 948 px at 1440. Spine = column 7 (736); roadmap body cols 4–9. (S)
4. Mission bio measure computed at wrapper font size (62ch at 18 px = 509 px; 39 chars/line at 30 px). Same on .lilt-texte. Use em on the text itself. (S)
5. Hero logo looks cropped flat at the ticker (ticker same rose as hero, no edge). Add a rose-50 border on .ticker. (S)
6. Plateau breaks vertical rhythm: kicker 48 px from top vs 140 px elsewhere; ticks 26 px above the night seam. (S)
7. Phone/tablet plateau: empty rose-50 strips under the sticky screen; last card cut. Fade cards on exit. (M)
8. Mini Lilt on phone: 8 px side padding breaks margins (20 px elsewhere); plugin at 0.79× → labels 6–7 px. Margins back; consider 1× window in a sideways scroller. (S)
9. Contact right column = lone link; footer repeats it in another style. (S)
10. Two eyebrows with two rules (mission 48 px gap mauve; plateau 12 px prune). One rule. (S)
11. Widows and bad breaks: « arrivent », « arrive », « dis- / nous », « janvier 2025 ». text-wrap pretty/balance; fr() non-breaking hyphen. (S)
12. Details: plateau star 96/48 px (rule 24/44) and 3 px overhang; FAQ « + » 6 px low; FAQ focus ring crosses hairlines; programme étiquettes change colour with the highlight. (S)

Keep: surlignage system (exactly three); Mini Lilt night block on desktop (fix the top seam only); type system and pale typographic lists (Principes, statement + figure).
