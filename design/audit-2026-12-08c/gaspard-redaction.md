# Copy-edit check, 2026-12-08 (Gaspard, web-content, read-only)

Verdict: clean on spelling, accents, naming, W-005; 82,6 % keeps its source. One truth problem (Kinda Plugin reads as released), repeats between neighbours, many unrendered keys.

Blocker
- B1 Kinda Plugin reads as released: awards[0] « AUJOURD'HUI » + « Des plugins audio qui ont du caractère dès qu’on les ouvre »; faq[0].a « Aujourd’hui, des plugins audio ». (Positioning report proposes « bientôt ».)

To fix
- F1 about.bio repeats the next heading; « émerger » 4× in 3 screens.
- F2 contact.text repeats faq[3] → « Festival, marque, label, artiste ou presse : un message suffit, on t’oriente vers la bonne personne. »
- F3 awards[4] « Demain » row written in the present → « Kinda News donnera la parole aux têtes d’affiche, et une vraie place aux nouveaux noms »
- F4 lilt.screenshotAlt is the sr text of the LED plugin scene; names six controls next to CINQ GESTES → « L’interface de Mini Lilt, dessinée en pixels sur l’écran »
- F5 « Toute la scène électro française » claims too much.
- F6 faq[4].q comma splice, masculine → « Artiste qui émerge : comment me faire connaître ? »
- F7 add ui.skipLink « Aller au contenu » to site.json.
- F8 scene 2 split mid-sentence for sr/no-JS (Théo chose it).
- F9 unrendered keys: role, description, phone, ring, about.contactLead/Tail, awards[].cover/alt, services[].image/alt, principles[].icon/image/alt, gallery.images, contact.label, seo.projects, ui.miniTag, ui.form, lilt.eyebrow/title/text/tag/hint/mockupLabel/noJs, projects/*.md.

Nits
- N1 awards[2] punctuation. N2 principles[1] repeats « montrer ». N3 scene 4 « PREMIER PLUGIN VOCAL » → « NOTRE PREMIER PLUGIN, BIENTÔT ». N4 « CLIQUE » on phone → « APPUIE POUR LA SUITE ». N5 awards[1] repeats the LED scene. N6 « Voir la vision » → « Lire la vision ». N7 figure.source longer than dossier (« Cour des comptes, janvier 2025 »). N8 statement « être découverts » vs « Être vu », four verbs for five branches. N9 og image alt. N10 robots noindex (deliberate before launch). N11 « Écrire à KINDA » = scroll in topbar, mailto in hero. N12 thin space before ; ! ? (typo.ts:16). N13 stale code fallbacks (ui.ts:31 straight apostrophe, LiltScreen.astro:25-35 old scene text and « Passer au motion suivant »).
