# Content audit, 2026-12-08 (Nora, web-content, read-only)

Score 7/10. Voice right, naming holds, no W-005 leak. Costs: "aujourd'hui" on Kinda Plugin while no plugin is out; "qui émergent" overused; half of site.json and all projects/*.md never rendered.

Top findings (rewrites in French ready to paste):
1. Kinda Plugin labelled « aujourd'hui » (site.json awards[0].year l.64, services[0].captions[0] l.141, faq[0], faq[1], projects/kinda-plugin.md:7, projects/kinda.md:11) — no plugin released; Mini Lilt is « bientôt ». Rewrite to « bientôt »; FAQ: « Aujourd’hui, un média : Kinda News. Très bientôt, un premier plugin gratuit : Mini Lilt. Demain, d’autres plugins, un label, des événements et un réseau. » (S)
2. « Toute la scène électro française » (services[1].captions[1]) unprovable → « L’actu électro en France, prise à la source ». (S)
3. « qui émergent » three times in the first two screens (H1, about.statement, about.bio). Keep in H1 only. (S)
4. about.bio gives away the next heading and repeats faq[2]. Rewrite: « KINDA est une maison bretonne, née entre Lannion, Rennes et Brest. Trois associés : Théo pour le son et le code, Tiphaine pour l’image, Kévin pour le réseau. Ce qu’on veut : que le talent d’un artiste suffise à lui faire une place. » (S)
5. about.statement has four verbs, the plateau five. Variants for Théo: A « Créer, être vu, sortir, rencontrer, jouer : on aide les artistes à passer chaque mur. » B « Du premier son à la première scène, on avance avec les artistes. » C « Aider les artistes à créer, être vus, sortir leurs projets, rencontrer les bonnes personnes et jouer devant un public. » (S)
6. Straight apostrophes everywhere; « 82,6 % » and « 1 000 » with breakable spaces; fr() only handles : ; ! ? « ». Use ’, U+202F, extend fr(). (M)
7. LED accents: src/scripts/lilt/police-pixel.js:65 strips diacritics (BIENTOT) while ecran/mot.js keeps them (CRÉER). Add É È Ê À Ô Ç. (M)
8. Content architecture: unrendered keys (description, role, phone, ring, gallery.images, awards[].cover/alt, services[].image/alt, principles[].icon/image/alt, about.contactLead/Tail, contact.label, ui.form.*, ui.miniTag, seo.projects.*), projects/*.md unused (no route); template key names (awards = roadmap, services = branches, gallery = statement, phone = Instagram). Rename, delete or park. (L)
9. Alt texts: screenshotAlt omits Wide; pixel-rose.png described as two different things; « plugin Kinda Plugin ». (S)
10. lilt.text: Pitch also goes down; Character never named. « Pitch la monte ou la descend, Character change son timbre, … » (S, check claims ledger)
11. CTAs: « Écrire à KINDA » both opens mailto and scrolls; « Voir la vision » stiff. → nav « Contact », CTA « Nous écrire », secondary « Découvrir KINDA ». (S)
12. FAQ artist: masculine only, answer doesn't say what to send. Q « Tu fais de la musique et tu commences à émerger : comment te faire connaître ? » A « Envoie-nous un lien vers ta musique et deux lignes sur toi. On écoute ce qu’on reçoit. … » (promise for Théo to sign). (S)

Minor: « Sortir » / « Sortir et développer ses projets » repeats; « Utile quand l'artiste grandit » weak; no og:site_name, OG image is the bare logo; figure source could carry its exact date.

Keep: the four principles (« Dire la vérité ou se taire »); the single sourced figure 82,6 % with source; naming discipline and partner-safe copy.
