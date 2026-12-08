# UX audit, 2026-12-08 (Salomé, web-reviewer, read-only)

Score 6/10. Hero clear with a working mailto; then today/tomorrow told twice, nothing checkable (no people, posts, studio), the "why" and the partner pitch at screens 6–9.
Measured: phone 9066 px ≈ 10.7 screens (contact at 9.5); desktop 12950 px ≈ 14.4 screens; « Cinq murs » 4.4 desktop screens (5 × 70svh + 100svh). Extra captures: scratchpad/audit-ux/.

1. Nothing proves « Aujourd'hui »: no photo, post, face or studio; services[].image and awards[].cover unrendered; Kinda News only linked via Instagram at the bottom. Fix: link Kinda News, proof strip (3–4 real posts + armchair/studio photo), three faces. (M)
2. « Kinda Plugin · Aujourd'hui » two rows above « Mini Lilt · Bientôt »; nothing to download. Copy fix. (S)
3. Today/tomorrow told twice back to back (Cinq murs + roadmap ≈ 3.8 phone screens). Merge. (M)
4. The why (82,6 %, « Le talent ne manque pas. La place, si. ») at screen ~6.8 phone / 9.7 desktop; partner answer hidden in FAQ accordion. Move statement after hero; lift partner answer into contact; mailto subjects per audience (Partenariat, Presse, Artiste). (S)
5. Pinned « Cinq murs » costs 4.4 desktop screens for ~60 words (global.css:440, Lenis lerp 0.1). ~35–40svh per branch, or no pin under 800 px height. (S)
6. Mini Lilt on phone: vertical drag on Pitch scrolled the page 91 px, value unchanged; knobs ~26 px, labels ~8 px at 374 px; no sound. Phone: static window + before/after audio; live window on wide fine-pointer screens; hint « glisse de côté ». (M)
7. Block name not reliably readable (H2 only sr-only + animated LED); four names on the page (Kinda Plugin, Kinda Mini, Mini Lilt, Kinda Lilt). Static readable « Mini Lilt » line; explain the hierarchy once. (S)
8. Team is a single clause; no photos, roles, credential. Three-person strip. (M)
9. Nav: no Mini Lilt, no Questions, no Instagram in phone menu; statement section has no id; no skip link; « Voir la vision » vague. (S)
10. Demo controls hidden until engine boots: Tab skips 8 controls. Figure count-up froze at « 75,0 % » in captures (false number for a sourced stat). Drop count-up or show final value. (S)

Minor: sticky LED screen on phone takes ~30 % of viewport and hides card heads; « tu » to partners and a gmail contact address — Théo's call.

Keep: the hero; Aujourd'hui/Demain tags (word + style, no dates); accessibility fallbacks (reduced motion, sr-only LED titles, labelled sliders, FAQ in HTML, no scroll trap).

Reorder: Hero → statement + figure → vision + three faces → Cinq murs merged with roadmap → Mini Lilt → principles → routed contact with partner answer → short FAQ → footer.
