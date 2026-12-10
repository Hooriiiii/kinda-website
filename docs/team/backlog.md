# Backlog

## For Théo

### WEB-006 Valider le cadrage (G1) et choisir l'arborescence (G2)
- status: waiting-theo
- role: lead
- claim: none
- mission: MSN-01
- gate: G1, G2
- depends: WEB-002
- theo: decide
- ask: docs/product/sitemap-options.md, questions 1 à 12 ; d'abord Q1 (page Kinda Mini pour le 20/12 : provisoire ou outil externe), Q2 (option A ou B), Q5 (langues).
- done when:
  - Théo's answer quoted with its date in this item
- evidence: none
- history:
  - 2026-12-07 lead: created from MSN-01.
  - 2026-12-07 Théo: option « B : portail + 2 sous-domaines », Kinda Mini « Page provisoire », langues « FR + EN plugins » (W-004). Questions 3, 4, 6–12 of sitemap-options.md still open; G1 brief approval pending.

## Items

### WEB-001 Benchmark reference sites for the KINDA website
- status: done
- role: web-researcher
- claim: web-researcher, run 1, 2026-12-07, tree: main
- mission: MSN-01
- gate: G1
- depends: none
- theo: none
- ask: none
- done when:
  - docs/research/benchmark-2026-12-07.md covers ≥ 12 sites in 4 groups (plugin makers, electro media, brands with both media and products, award-winning studio/artist sites), each with URL, date, top navigation, page types, distinctive / templated
  - a patterns section where each pattern cites ≥ 3 sites
- evidence: docs/research/benchmark-2026-12-07.md: 18 sites in 4 groups (15 opened live, 2 via Awwwards, Output not opened); 9 patterns each citing 3+ sites; 8 outliers. Lead checked headings and pattern section.
- history:
  - 2026-12-07 lead: created from MSN-01.
  - 2026-12-07 web-researcher: benchmark written from text-only fetches; visual claims unverified.
  - 2026-12-07 lead: verified, done.

### WEB-002 Write the brief and two sitemap options
- status: done
- role: web-product
- claim: web-product, run 1, 2026-12-07, tree: main
- mission: MSN-01
- gate: G1, G2
- depends: none
- theo: none
- ask: none
- done when:
  - docs/product/brief.md: goals per audience, v1 scope, out of v1, ranked priorities, G2 and G3 criteria
  - docs/product/sitemap-options.md: two independent options for Kinda News vs Kinda Plugin (sections of one site vs distinct universes/subdomains), each with page list, page jobs, primary action, trade-offs, and a recommendation
  - numbered questions for Théo
- evidence: docs/product/brief.md (116 lines), docs/product/sitemap-options.md (165 lines): options A and B with page tables, comparison, recommendation A, page management, 12 questions. Lead checked the J1 conflict against dossier line 809 (« page de téléchargement et liste d'e-mails ouvertes »).
- history:
  - 2026-12-07 lead: created from MSN-01.
  - 2026-12-07 web-product: brief and two sitemap options written; next Théo answers Q1 (Kinda Mini path) and Q2 (option).
  - 2026-12-07 lead: verified, done.

### WEB-003 Write key copy for v1 pages
- status: waiting-theo
- role: web-content
- claim: web-content, run 3, 2026-12-07, tree: main
- mission: MSN-01
- gate: G2
- depends: WEB-002
- theo: listen
- ask: none
- done when:
  - content/ holds real copy for every v1 page of the chosen sitemap (option B, W-004), 2–3 headline variants for home, plugins and news
- evidence: run 3: content/ revised for W-005; lead's own grep (HTML comments and front matter stripped) finds 0 visible hits for 2026, 2027, provisoire, robot, 144, 4 893, 29 €. Theo to judge: portal and concepts headlines, « outil de veille », tutoiement for partners, single contact address, TikTok in « demain ».
- history:
  - 2026-12-07 lead: created from MSN-01.
  - 2026-12-07 web-content run 2: all v1 copy written.
  - 2026-12-07 lead: recycled after W-005 (partner entry point); run 3 revises.
  - 2026-12-07 web-content run 3: W-005 revision done.
  - 2026-12-07 lead: verified (0 visible hits); waiting for Théo's listen.

### WEB-004 Figma wireframes of the sitemap options
- status: waiting-theo
- role: web-art-director
- claim: lead (Figma tools only reach the main session), 2026-12-07
- mission: MSN-01
- gate: G2
- depends: WEB-002 (WEB-003 copy to swap in when done)
- theo: decide
- ask: Les fils de fer (structure, poids des deux portes, barre KINDA, ordre des blocs, page Kinda Mini provisoire) te conviennent-ils ?
- done when:
  - a new section on the Figma page Théo pointed to (node 7-7) holds greyscale wireframes of home, plugins, a plugin page, news, an article, about, at mobile and desktop, with real copy; no existing node modified
- evidence: Figma page « 🗃️ Annexes & pistes », section 494:2 « Site KINDA · Fils de fer · G2 · option B (2026-12-07) »: 4 local components (WF / Barre KINDA, Bouton, Bouton secondaire, Média), 12 frames (portail accueil + manifeste, plugin accueil + Kinda Mini provisoire, news accueil + artistes; desktop 1440 and mobile 375), reading note 496:538. Existing nodes untouched (7:20, 7:21, 486:2). Copy is provisional from dossier v6. Screenshots checked; mobile button rows fixed to wrap.
- history:
  - 2026-12-07 lead: created from MSN-01.
  - 2026-12-07 lead: built in Figma with provisional dossier copy; waiting for Théo (G2) and for WEB-003 copy.

### WEB-005 Three independent visual directions in Figma
- status: proposed
- role: web-art-director
- claim: none
- mission: MSN-01
- gate: G3
- depends: WEB-006
- theo: decide
- ask: none
- done when:
  - three directions, each with board + home mock-up (desktop and mobile) and the anti-template check, in a new Figma section; Théo and Tiphaine choose one or kill all
- evidence: none
- history:
  - 2026-12-07 lead: created from MSN-01.

### WEB-007 Screenshot-check unopened and visual-claim sites of the benchmark
- status: proposed
- role: web-researcher
- claim: none
- mission: MSN-01
- gate: G3
- depends: Théo grants Claude in Chrome read-only
- theo: decide
- ask: Autorises-tu Chrome en lecture seule pour la recherche ?
- done when:
  - screenshots of ≥ 8 sites (Output, Minimal Audio, Mutek, Groove Motive, Teenage Engineering home, Ableton Loop, NI blog, Arturia community) in docs/research/screens/ with a note on whether text-based claims hold
- evidence: none
- history:
  - 2026-12-07 lead: created from WEB-001 delta (proposed role "web-browser" does not exist; mapped to web-researcher with a Chrome grant).

### WEB-008 SEO research: keywords, competitors, subdomains vs subfolders
- status: done
- role: web-researcher
- claim: web-researcher, run 2, 2026-12-07, tree: main
- mission: MSN-01
- gate: G2
- depends: WEB-001
- theo: none
- ask: none
- done when:
  - docs/research/seo-2026-12-07.md: keyword map FR + EN per v1 page with search intent and difficulty signal; who ranks today for the key queries; evidence (graded) on subdomains vs subfolders; technical SEO checklist for Astro; ≥ 6 subgenre media sites
- evidence: docs/research/seo-2026-12-07.md (9 sections: keyword map FR/EN, proxy rankings, brand risk, graded subdomain vs subfolder evidence recommending one domain, Astro checklist, 7 niche media sites). Lead checked section list.
- history:
  - 2026-12-07 lead: created from WEB-001 delta.
  - 2026-12-07 lead: widened and claimed after W-006 (SEO priority).
  - 2026-12-07 web-researcher run 2: complete, rechecked after restart.
  - 2026-12-07 lead: verified, done. Subdomain vs subfolder goes to Théo.

### WEB-009 Draft the robot-to-site data contract
- status: proposed
- role: web-platform-engineer
- claim: none
- mission: MSN-01
- gate: G2
- depends: WEB-006
- theo: decide
- ask: none
- done when:
  - src/lib/contracts.md lists fields (title, date, image, photo credit, AI mention, ad mention, source, artists cited, IG link) and the delivery mode for latest posts and future articles; reviewed by Théo
- evidence: none
- history:
  - 2026-12-07 lead: created from WEB-002 delta.

### WEB-010 Provisional Kinda Mini download page for 2026-12-20
- status: proposed
- role: web-platform-engineer
- claim: none
- mission: MSN-01
- gate: none (exception W-004)
- depends: WEB-003
- theo: decide
- ask: Outil d'e-mail et hébergement de l'installeur ? Nom de domaine ?
- done when:
  - one Astro page at the final plugins address (FR + EN), charter tokens, download behind e-mail with a separate unchecked newsletter box, legal notice and privacy pages; Lighthouse mobile ≥ 90; built and previewed, not published without Théo
- evidence: none
- history:
  - 2026-12-07 lead: created from W-004.

### WEB-011 Revise the brief for W-005 (partners first, vision not planning)
- status: done
- role: web-product
- claim: web-product, run 2, 2026-12-07, tree: main
- mission: MSN-01
- gate: G1
- depends: none
- theo: decide
- ask: none
- done when:
  - docs/product/brief.md and sitemap-options.md (option B part) put partners met in person first, state W-005 as a rule with a G2 check, and drop public pages or blocks whose job is internal (dated timeline, test-phase pages shown as such)
- evidence: docs/product/brief.md (144 lines: W-005 rule §2, partner feeling §3, partners first §4, G2 check §8.6 a/b/c, G3 §9.8); sitemap-options.md (option B rewritten, /concepts off the public site, Aujourd'hui/Demain, 12 questions). Lead checked headings; robot figures appear once, only in the list of removals.
- history:
  - 2026-12-07 lead: created from W-005.
  - 2026-12-07 web-product run 2: brief and option B revised for W-005.
  - 2026-12-07 lead: verified, done.


### WEB-012 Run the W-005 public-content check on content/ and the Figma wireframes
- status: proposed
- role: web-qa
- claim: none
- mission: MSN-01
- gate: G2
- depends: WEB-003 run 3
- theo: none
- ask: none
- done when:
  - brief §8.6 a/b term and date list run on content/ and the wireframe text; every match listed with its category; 0 unallowed match
- evidence: none
- history:
  - 2026-12-07 lead: created from WEB-011 delta.

### WEB-013 Website moodboard from Pinterest
- status: waiting-theo
- role: lead (Figma and Chrome only reach the main session)
- claim: lead, 2026-12-07
- mission: MSN-01
- gate: G3 (input)
- depends: none
- theo: decide
- ask: Quelles ambiances garder (A sites roses, B matrice LED, C éditorial, D pages plugins) et quelles images sortir ?
- done when:
  - Figma page « 🌸 Marque · Moodboard », section 502:2: 4 themed rows, 32 Pinterest images (pin link in layer name), a "what we take / avoid" note per theme; existing brand moodboard untouched
- evidence: section 502:2, 32 image fills checked by script, screenshot checked.
- history:
  - 2026-12-07 Théo: « va faire un moodboard peut être avant », « en te basant sur des images pinterest », « et claude in chrome ».
  - 2026-12-07 lead: built via Claude in Chrome (read-only Pinterest search) and Figma upload.

### WEB-014 Colour mock-ups: portal (A) and Kinda Plugin (B, Lilt style)
- status: waiting-theo
- role: lead (Figma only reaches the main session)
- claim: lead, 2026-12-07
- mission: MSN-01
- gate: G3
- depends: W-007
- theo: decide
- ask: Le portail rose (A) et Kinda Plugin façon Lilt (B) te plaisent-ils ? À montrer à Tiphaine.
- done when:
  - Figma page « 🗃️ Annexes & pistes », section 505:124: portal home desktop 505:126 + mobile 505:220; Kinda Plugin home desktop 506:166 + mobile 506:1358; reuse Goutte (439:4) and Logo KINDA (413:1926); W-005 copy (no dates, no metrics); Théo and Tiphaine approve or ask changes
- evidence: screenshots checked; portal nav fixed to pale so the logo shows; mobile caption row wrapped.
- history:
  - 2026-12-07 Théo: « A c'est cool. B pour kinda plugin et fait qu'il fit avec le desig de Kinda mini lilt. »
  - 2026-12-07 lead: built portal and Kinda Plugin home in colour.

### WEB-016 Prototype v2 on the Elias Vent Astro template (MIT, Startfrom) with KINDA art direction
- status: waiting-theo
- role: lead (branch proto/elias-vent)
- claim: lead, 2026-12-07, tree: proto/elias-vent
- mission: MSN-01
- gate: G4
- depends: W-007
- theo: decide
- ask: Le rendu v2 (http://localhost:4321) te plaît-il ? Qu'est-ce qu'on change ?
- done when:
  - template code reviewed (no install scripts, no eval); Google Analytics, Vercel analytics and vendor badge removed; KINDA tokens (nuit #2a0a1b, rose charter, Archivo Narrow), KINDA visuals exported from Figma section 511:218, French copy from content/ and the Notion vision; npm run build passes; Théo's verdict quoted
- evidence: build OK (6 pages); checked in Chrome (hero carousel, services with 5 verbs). Notion notes in docs/research/notion-kinda-2026-12-07.md.
- history:
  - 2026-12-07 Théo: « le rendu est un 02/10 » for WEB-015; « je veux que tu me propose des template astro et que tu ailles juste rajouter notre D.A. »; chose « Elias Vent (Recommandé) »; « va sur notion de Kinda pour du contexte pour le contenu, et édito ».
  - 2026-12-07 lead: WEB-015 (proto/g4) superseded by this item.

### WEB-017 Redesign spec
- status: done
- role: web-art-director
- claim: web-art-director, run 1, 2026-12-07, tree: proto/elias-vent
- mission: MSN-02
- gate: G4
- depends: none
- theo: none
- ask: none
- done when:
  - design/redesign-spec.md: diagnosis, page direction (A vs B), per-section spec, tokens, anti-template check, ≤ 12 prioritised changes with files
- evidence: design/redesign-spec.md (354 lines: diagnosis, 11-section one page, surfaces, tokens, anti-template 9/9 with 2 watch points, contrast table, 12-step change list). Absorbed W-008, W-009, W-010. Lead applied its copy flags (services[].wall from Notion obstacles, anchor nav, figure.value/label).
- history:
  - 2026-12-07 lead: created from MSN-02.
  - 2026-12-07 web-art-director: spec written (3 revisions mid-run).
  - 2026-12-07 lead: verified outline, done.

### WEB-018 Baseline QA audit
- status: done
- role: web-qa
- claim: web-qa, run 1, 2026-12-07, tree: proto/elias-vent
- mission: MSN-02
- gate: G4
- depends: none
- theo: none
- ask: none
- done when:
  - tests/baseline-2026-12-07.md: build, leftover English, Lighthouse mobile+desktop, SEO basics, weight, contrast
- evidence: tests/baseline-2026-12-07.md; tests/baseline-dist-checks.mjs (exits non-zero on current dist, 12 failures); tests/lighthouse/*.json. Home mobile perf 78 / a11y 98 / TBT 950 ms; project page mobile LCP 5.0 s (606 KB PNG); 3.1 MB PNG; no focus-visible; English leftovers in Principles and 404.
- history:
  - 2026-12-07 lead: created from MSN-02.
  - 2026-12-07 web-qa: baseline measured.
  - 2026-12-07 lead: verified files and checker exit code, done.

### WEB-019 Copy and editorial pass on the template
- status: waiting-theo
- role: web-content
- claim: web-content, run 4, 2026-12-07, tree: proto/elias-vent
- mission: MSN-02
- gate: G4
- depends: none
- theo: listen
- ask: Phrase d'accroche (A en place, B/C dans vitrine.fr.md) ; tutoiement face aux partenaires ; citer Dancing Dead Records ; « aujourd'hui » pour Kinda Mini ; publier le chiffre Cour des comptes 82,6 % ; adresse de contact réelle.
- done when:
  - src/content/site.json and projects/*.md partner-grade French, SEO titles, slot lengths respected, list of component strings to translate
- evidence: src/content/site.json (new keys seo, ui), projects/*.md, content/portail/vitrine.fr.md; lead ran JSON.parse OK, build OK (6 pages), rendered-HTML grep: only « © 2026 » (allowed). 9 component strings listed for WEB-020; fake form success flagged.
- history:
  - 2026-12-07 lead: created from MSN-02.
  - 2026-12-07 web-content run 4: one-page vision copy.
  - 2026-12-07 lead: verified (JSON, build, grep).

### WEB-020 Implement the redesign spec
- status: review
- role: web-design-engineer
- claim: web-design-engineer, run 1, 2026-12-07, tree: worktree from proto/elias-vent
- mission: MSN-02
- gate: G4
- depends: WEB-017, WEB-018, WEB-019
- theo: decide
- ask: none
- done when:
  - spec changes implemented in a worktree, build green, Lighthouse not worse than baseline, merged by the lead
- evidence: commit dec2d84 merged into proto/elias-vent (fast-forward). Lead re-ran: build 2 pages; tests/baseline-dist-checks.mjs 0 failures (was 12); surfaces 1 night / 4 pale / 8 rose / 2 soft; 0 <form>; mailto team.at.kinda@gmail.com; checked in Chrome (hero, mission, branches switcher, où on va, Kinda Mini band, figure, contact). Engineer reports Lighthouse mobile 100/100/100/69 (LCP 1.3 s, TBT 20 ms). Typecheck not available yet.
- history:
  - 2026-12-07 lead: created from MSN-02.
  - 2026-12-07 web-design-engineer: one-page vitrine implemented in one pass.
  - 2026-12-07 lead: verified and merged; blind review WEB-021 running.

### WEB-021 Blind review and QA re-check of the redesign
- status: done
- role: web-reviewer
- claim: web-reviewer, run 1, 2026-12-07, tree: proto/elias-vent
- mission: MSN-02
- gate: G4
- depends: WEB-020
- theo: none
- ask: none
- done when:
  - review grid filled; web-qa re-runs the baseline checks and compares
- evidence: grid C4 A4 P4 M4 B4 Copy3; 0 blocker, 2 major (M1 no-JS switcher hides 4/5 branches; M2 hard-coded copy incl. invented « Le manifeste »), 11 minor; screenshots scratchpad/rv/. Lead read the report; findings turned into WEB-022..024.
- history:
  - 2026-12-07 lead: created from MSN-02.
  - 2026-12-07 web-reviewer: blind review done.


### WEB-022 Review fixes in components (M1, M2 wiring, m1, m4–m8, m10)
- status: done
- role: web-design-engineer
- claim: web-design-engineer, run 2, 2026-12-07, tree: worktree from proto/elias-vent
- mission: MSN-02
- gate: G4
- depends: none (keys named in advance, see WEB-023)
- theo: none
- ask: none
- done when:
  - no-JS 1440 shows all five branches; no visible French literal in src/components outside site.json keys; Bientôt Étiquette identical in both places; switcher names keyboard-reachable or not interactive; figure accessible value; logo SVG once via symbol/use; dead helpers removed; build + dist checks green
- evidence: commit 0468bd8 merged (9fe00b7). Lead re-ran build 2 pages, dist checks 0 failures; new ui keys render; Chrome check of roadmap and switcher. Engineer: astro check 0/0/0, no-JS 1440 5/5 Cartes, no-JS 390 nav tabbable.
- history:
  - 2026-12-07 lead: created from WEB-021.
  - 2026-12-07 web-design-engineer run 2: review fixes.
  - 2026-12-07 lead: verified and merged.

### WEB-023 ui keys and sentence-case roadmap titles (M2, m2, m10)
- status: waiting-theo
- role: web-content
- claim: web-content, run 5, 2026-12-07, tree: proto/elias-vent
- mission: MSN-02
- gate: G4
- depends: none
- theo: listen
- ask: Valides-tu « Notre raison d'être », « Cinq murs, une branche pour chacun », « Ce qui existe déjà, ce qui arrive », « Ce qu'on nous demande », « Plugin gratuit · bientôt » ?
- done when:
  - site.json has ui.manifesteEyebrow, ui.branchesHeading, ui.roadmapHeading, ui.faqHeading, ui.miniTag, ui.sourcePrefix, ui.heroSecondary, ui.contactCta, ui.aria.{main,menu,footer}; awards[].project in sentence case; JSON valid
- evidence: site.json ui keys (11) + awards in sentence case; lead ran JSON.parse OK and build OK.
- history:
  - 2026-12-07 lead: created from WEB-021.
  - 2026-12-07 web-content run 5: keys written.
  - 2026-12-07 lead: verified JSON and build.

### WEB-024 Prune dangling asset paths and unused images (m9)
- status: proposed
- role: web-platform-engineer
- claim: none
- mission: MSN-02
- gate: G4
- depends: WEB-022, WEB-023
- theo: none
- ask: none
- done when:
  - no content path points to a deleted file; public/ holds only referenced files
- evidence: none
- history:
  - 2026-12-07 lead: created from WEB-021.

### WEB-025 Surlignage phrases come from content
- status: proposed
- role: web-content + web-design-engineer
- claim: none
- mission: MSN-02
- gate: G4
- depends: WEB-023
- theo: listen
- ask: Quels mots surligner dans « Ce qui existe déjà, ce qui arrive » ?
- done when:
  - highlighted phrases live in site.json (ui.marks.<section>); build warns when a phrase is not found; roadmap heading has its highlight again
- evidence: none
- history:
  - 2026-12-07 lead: created from WEB-022 open point (roadmap heading lost its mark).

### WEB-026 QA re-check of the redesign vs baseline
- status: done
- role: web-qa
- claim: web-qa, run 2, 2026-12-07, tree: proto/elias-vent
- mission: MSN-02
- gate: G4
- depends: WEB-022, WEB-023
- theo: none
- ask: none
- done when:
  - tests/redesign-2026-12-07.md compares every baseline check (Lighthouse x4, SEO, weight, contrast, English leftovers) and adds screenshots at 375/768/1440
- evidence: tests/redesign-2026-12-07.md; e2e and contrast scripts shown failing first; Lighthouse mobile 100/100/100/69 LCP 1.3 s TBT 40 ms; desktop 100/100/100/69; dist 1.4 MB (was 3.6); axe serious/critical 0 at rest; no regression. G4 QA criteria pass; feel approval pending Théo and Tiphaine.
- history:
  - 2026-12-07 lead: created from MSN-02 wave 3.
  - 2026-12-07 web-qa run 2: re-check done.
  - 2026-12-07 lead: verified files, done.


### WEB-027 Polish after QA: hide inactive branch panels, light og:image, drop unused PNG and .woff, quality scripts
- status: proposed
- role: web-design-engineer + web-platform-engineer
- claim: none
- mission: MSN-02
- gate: G5
- depends: none
- theo: none
- ask: none
- done when:
  - axe color-contrast 0 at 1440 after scroll round-trip; og:image < 100 KB; no unused PNG in dist; woff2 only; `npm run check` and `npm run test` wired and failing on break cases
- evidence: none
- history:
  - 2026-12-07 lead: created from WEB-026 D1, D3–D5.

### WEB-028 Manual keyboard, screen-reader and reduced-motion pass
- status: proposed
- role: web-qa
- claim: none
- mission: MSN-02
- gate: G5
- depends: none
- theo: none
- ask: none
- done when:
  - notes per audience, 0 blockers, reduced-motion screenshots
- evidence: none
- history:
  - 2026-12-07 lead: created from WEB-026.

### WEB-029 Copy: Kinda News ambition and interviews; Kinda Mini plugin renamed Lilt
- status: waiting-theo
- role: web-content
- claim: web-content, 2026-12-08, tree: main
- mission: MSN-03
- gate: G4
- depends: none
- theo: decide
- ask: approve the Kinda News sentence and the Lilt naming on the page
- done when:
  - 0 occurrence of "fauteuil" in src/; Kinda News says interviews + other formats, the ambition (a major electronic-music media) and the place given to young artists next to known names
  - the vocal plugin is named Lilt (DAW name "Lilt Mini", range Kinda Mini, free, « Bientôt ») everywhere in src/; keys for the Lilt section exist in site.json
- evidence: grep fauteuil in src = 0; Lilt in all visible copy; `lilt` key (8 fields); npm run build OK (lead re-run 2026-12-08)
- history:
  - 2026-12-08 lead: created from Théo's feedback (« le fauteuil rose, ça s'appellera pas comme ça […] juste des interviews »; « le nouveau nom de ce plugin […] mini lilt »).
  - 2026-12-08 web-content: copy done; Lilt title A/B/C for Théo; screenshot still shows the old header.
  - 2026-12-08 lead: verified (build, greps); waiting for Théo's verdict on the lines.

### WEB-030 Lilt section in pixel mode with the interactive mockup
- status: waiting-theo
- role: web-design-engineer
- claim: web-design-engineer, 2026-12-08, tree: worktree
- mission: MSN-03
- gate: G4
- depends: WEB-029
- theo: decide
- ask: feel of the pixel section and the clickable mockup
- done when:
  - the section renders as an LED/pixel screen (engine from kinda-ecran / kinda-mini-motion), shows a current screenshot of the plugin and the v2-n3 mockup clickable in the page (no mic request, no external font or CDN), reduced-motion and no-JS fallbacks; Lighthouse mobile perf ≥ 90, LCP < 2.5 s
- evidence: 7b102ad merged (1834e82). Engineer: dist check 8/8 (5 FAIL before), Lighthouse mobile 100/100 LCP 1.4 s TBT 50 ms, worker 30 fps, main thread 0.16 ms/frame, 0 third-party, no getUserMedia. Lead re-run: build OK, #lilt present, e2e PASS except 'targets >= 24px' on the 6 visually-hidden native controls (test false positive, see WEB-034); screenshot reviewed
- history:
  - 2026-12-08 lead: created from Théo's feedback (« adopte le motion […] du plugin », « mets la maquette HTML […] interactive », « toute la partie mini lilt en mode pixel »).
  - 2026-12-08 web-design-engineer: LiltScreen live (worker, boot, autopilot, seams, LED signs, accessible controls, poster).
  - 2026-12-08 lead: merged and verified; pixel font lacks accents (« BIENTOT »); Théo to judge boot bounce, Stutter ON, LED title plate.

### WEB-031 UI/UX audit by three specialists (art direction, UX/a11y, motion and craft)
- status: done
- role: ad-hoc reviewers (general-purpose, read-only)
- claim: 3 auditors, 2026-12-08
- mission: MSN-03
- gate: G4
- depends: none
- theo: decide
- ask: which findings to apply
- done when:
  - three independent reports in design/audit-2026-12-08/, each with charter compliance, ranked findings with file:line and screenshot evidence
- evidence: design/audit-2026-12-08/{margaux,yann,ines}.md (6.5, 6, 5.5 /10) + screenshots; lead checked files exist
- history:
  - 2026-12-08 lead: created from Théo's request (sous-agents UI/UX, personnalités et expertises différentes).
  - 2026-12-08 lead: three reports received and checked; structural proposals (section order, merged today/tomorrow, team block, routed contact) go to Théo; non-structural fixes become WEB-032.


### WEB-032 Visual and motion polish from the audits (non-structural)
- status: waiting-theo
- role: web-design-engineer
- claim: web-design-engineer (2nd), 2026-12-08, tree: worktree
- mission: MSN-03
- gate: G4
- depends: WEB-031
- theo: decide
- ask: feel after polish
- done when:
  - section titles one hierarchy; surlignage as a low marker stroke, at most 3 on the page, drawn in sequence; hairlines in palette; reveals one-shot with no lingering blur; switcher crossfade without ghosting; smooth anchor scroll; rem type tokens; axe 0, Lighthouse mobile perf >= 95
- evidence: b0349d9 merged (fa6accb). Engineer: marks 10→3, parked blur 22/9/2→0, ghost frames 12/24→0, anchors smooth, rem tokens, Lighthouse mobile 100/100 LCP 1.4 s. Lead re-run: build OK, 3 marks in dist, redesign-e2e all PASS at 375/768/1440 (axe 0, no overflow, no errors, no-JS OK)
- history:
  - 2026-12-08 lead: created from Margaux 1-5, Inès 1-4, Yann (rem tokens, focus follows switcher).
  - 2026-12-08 web-design-engineer: non-structural findings applied; structural ones wait for Théo.
  - 2026-12-08 lead: merged and verified; Théo to judge the feel.


### WEB-033 Ticker and roadmap years in sentence case; skip link
- status: proposed
- role: web-content + web-design-engineer
- claim: none
- mission: MSN-03
- gate: G5
- depends: WEB-032
- theo: none
- ask: none
- done when:
  - site.json ticker and awards[].year not all-caps; ui.skipLink exists and the first Tab stop jumps to #vision; axe 0
- evidence: none
- history:
  - 2026-12-08 lead: created from WEB-032 proposals.

### WEB-034 Clean-up after WEB-030: images, dead CSS, accents, target-size test
- status: proposed
- role: web-content + web-design-engineer + web-qa
- claim: none
- mission: MSN-03
- gate: G5
- depends: WEB-030
- theo: none
- ask: none
- done when:
  - kinda-mini.md images point to /lilt/mini-lilt-*; no /kinda/kinda-mini-* left; no .mini- selector in global.css; site.ui.liltSemitones exists; pixel font renders É/Ô/À; redesign-e2e target-size check skips visually-hidden controls and passes
- evidence: none
- history:
  - 2026-12-08 lead: created from WEB-030 report and lead verification.

### WEB-035 Rebuild the Lilt block on the kinda-ecran engine; the plugin drawn clean, like the real one
- status: waiting-theo
- role: web-design-engineer
- claim: web-design-engineer, run WEB-035, 2026-12-08, tree: worktree
- mission: MSN-03
- gate: G4
- depends: WEB-030
- theo: listen — ask: is the block now « kinda-ecran », and does the plugin look like the real one?
- ask: none
- done when:
  - the block's LED screen is drawn with kinda-ecran's own pieces (src/panneau.js LED render, src/kit.js theme « nuit », 256 x 144 scene space, police-pixel 5 x 7, the letter-by-letter logo from src/formes.js), with scenes written for Mini Lilt
  - the interactive plugin has no LED mask over it: side by side with ~/CLionProjects/kinda-mini/docs/images/organic-motion-stutter-on.png at the same size, knobs are flat pink discs with a soft glow, text is crisp, no element overlaps (Character / Wide today overlap)
  - build, e2e at 375/768/1440, axe serious/critical 0, Lighthouse mobile perf >= 95, no third-party request, no getUserMedia, no sound
- evidence: c8e3a8b merged e2f415b; lead re-ran tests/web-035-checks.mjs (all pass at 375@3/768@2/1440@1/1440@2), redesign-e2e (axe 0, no overflow, only WEB-034 target-size false positive), build OK; lead looked at 12 frames of the title band and at design/web-035/plugin-vs-reference.png
- history:
  - 2026-12-08 lead: created from Théo's words « pour la partie lilt reprendre le repo "kinda-ecran" pour faire le bloc » and « pour le plugin le rendu n'est pas bon » (2026-12-08).
  - 2026-12-08 web-design-engineer: block rebuilt on kinda-ecran (src/scripts/ecran/), plugin drawn crisp at integer scale; Lighthouse mobile 100.
  - 2026-12-08 lead: verified and merged; waits for Théo to look.

### WEB-036 Three directions for the « Cinq murs » block that look professional
- status: done
- role: web-art-director
- claim: web-art-director, run WEB-036, 2026-12-08, tree: main (design/ only)
- mission: MSN-03
- gate: G4
- depends: none
- theo: decide — ask: which of the three directions for « Cinq murs » (or none)?
- ask: none
- done when:
  - 3 independent directions in design/web-036/, each a self-contained HTML mock-up at 1440 and 390 with the real copy from site.json services, plus PNG screenshots
  - each passes the anti-template list and the brand rules; each keeps the idea (five walls -> five branches, today vs tomorrow)
  - a one-page French comparison for Théo (what changes, why it reads as pro, cost to build)
- evidence: design/web-036/{a-sommaire,b-plateau,c-cinq-murs}/ (HTML + PNG 1440/390), design/web-036/comparatif.md; AD recommends B
- history:
  - 2026-12-08 lead: created from Théo's words « "Cinq murs, une branche pour chacun" bonne idée ce bloc mais le rendu est pas pro » (2026-12-08). Lead captures: design/web-036 brief.
  - 2026-12-08 web-art-director: 3 directions + comparatif delivered (no Bash); lead ran shoot.mjs and looked at all six shots. B recommended.
  - 2026-12-08 lead: Théo chose B: « on part sur la B » (2026-12-08). Build in WEB-037.

### WEB-037 Build « Cinq murs » as direction B, le plateau
- status: waiting-theo
- role: web-design-engineer
- claim: web-design-engineer, run WEB-037, 2026-12-08, tree: worktree
- mission: MSN-03
- gate: G4
- depends: WEB-035 (same role; avoid global.css conflicts)
- theo: listen — ask: does the built plateau match the mock and feel pro?
- ask: none
- done when:
  - Services.astro rebuilt from design/web-036/b-plateau/index.html: rose-500 stage, LED screen with the kinda-ecran 5 x 7 font spelling the verb, lower-third with branch, programme list 01-05 as buttons (aria-current), progress bar
  - screen, lower-third and programme always in sync (one index); the old desync and ghost text gone, shown failing first
  - phone: sticky screen, lower-thirds scroll under; no-JS and reduced motion readable; étoile not clipped
  - if the dark screen doubles the Lilt night block once WEB-035 lands, use the kinda-ecran « rose » theme and show both to Théo
  - build, e2e 375/768/1440, axe serious/critical 0, Lighthouse mobile perf >= 95
- evidence: e36a61b merged; lead re-ran tests/web-037-checks.mjs (all pass) and redesign-e2e (only the WEB-034 target-size false positive) on the merged build; looked at design/web-037 rose/nuit 1440 and 375; ships theme rose (THEME in Services.astro), nuit available
- history:
  - 2026-12-08 lead: created from Théo's choice of B (2026-12-08); waits for WEB-035 to finish (one item per role).
  - 2026-12-08 web-design-engineer: plateau built, one index, desync 88/546 frames -> 0; ghost text never reproduced on old code.
  - 2026-12-08 lead: verified and merged; Théo picks rose or nuit.

### WEB-038 Polish lot from the 2026-12-08b audits (no Théo decision needed)
- status: waiting-theo
- role: web-design-engineer (+ web-content for typography)
- claim: web-design-engineer run WEB-038 (tree: worktree) + web-content run WEB-038-typo (tree: worktree), 2026-12-08
- mission: MSN-03
- gate: G4
- depends: none
- theo: decide — ask: go for the polish lot?
- ask: none
- done when:
  - plateau: verb cap height varies <= 1.7x, LED pitch >= 4 px at 375 and >= 6 px at 1440, ~40svh per branch, no empty card strip at 375/768, prune LEDs on phone, kicker on the section rhythm, star 44 px
  - Mini Lilt: seams rest at a visible dither band; phone margins 20 px; touch drag changes a knob without scrolling; controls reachable by Tab before engine load; plugin header « Lilt » rose-50 not #FFFFFF, no overlap
  - grid spine at column 7 (mission bio, roadmap body), measures in em; hero ticker edge; one eyebrow rule; contact link moved, footer same style
  - typography: ’ apostrophes, U+202F in 82,6 % and 1 000, non-breaking hyphen in -nous/-toi, text-wrap pretty/balance, LED pixel font with É È Ê À Ô Ç (no more BIENTOT)
  - figure shows its true value at every frame (no count-up from 0); og:image 1200x630 pale logo on rose-500 flat; FAQ + and focus ring fixed
  - build, e2e, axe 0, Lighthouse mobile >= 95
- evidence: 0e2e334 + 9c5c798 merged (3782c9e, a8bbd09); lead re-ran web-038-checks (all pass), web-037-checks (all pass), redesign-e2e (only the 6 hidden Lilt inputs target-size false positive), build OK; design/web-038/ before/after; Lighthouse mobile 100 (agent). Sources: design/audit-2026-12-08b/{salome-ux,hugo-ui,nora-content,arthur-charte}.md
- history:
  - 2026-12-08 lead: created from the four audits (Théo: « lance une équipe de sous-agent en design UX-UI, content managment, design, repect de la charte », 2026-12-08).
  - 2026-12-08 lead: Théo: « go pour le lot de finitions » (2026-12-08). Split: content typography in site.json/projects by web-content; the rest by web-design-engineer.
  - 2026-12-08 lead: both parts verified and merged; Théo to look (phone plateau verbs 28 px caps; programme highlight without rose-50 row). Next: ui.skipLink and Lilt hint keys to site.json (web-content).

### WEB-039 Pixels only for Kinda Plugin: plateau without LEDs; Kinda Plugin block as a full-height pixel motion screen with the pixelated plugin inside
- status: waiting-theo
- role: web-design-engineer (+ web-content for the scene copy)
- claim: web-design-engineer run WEB-039 (tree: worktree) + web-content run WEB-039-copy (main, uncommitted), 2026-12-08
- mission: MSN-03
- gate: G4
- depends: WEB-038
- theo: listen — ask: does the plateau stay cool without pixels, and does the pixel block present Kinda Plugin well?
- ask: none
- done when:
  - no LED/pixel drawing outside #lilt (plateau screen replaced by a non-pixel graphic idea, keeps one index sync and the WEB-037 checks)
  - #lilt is one LED screen whose scenes fill the whole block height: name, features, Kinda Mini = free range, Kinda + plugin name = paid version later, goal = accessible tools for young artists; the plugin appears in the same LED grid, pixelated like the original mockup render; clicking it (or Enter) dissolves it to the next scene
  - all scene text also in HTML for screen readers; reduced motion and no-JS readable; no sound, no mic, no third-party
  - build, e2e 375/768/1440, axe 0, Lighthouse mobile >= 95
- evidence: 3cb76f6 merged; copy 1a0284b, 2f01560 (Théo: « A pour 6, et ok pour s2 »); pluginPasser relabelled « Passer à la scène suivante » (button skips any scene); lead re-ran web-039/037/038 checks and redesign-e2e on the merged build: all pass (target-size false positive gone); design/web-039/
- history:
  - 2026-12-08 lead: created from Théo's words (2026-12-08): « les pixels sont réservés à kinda plugin … trouver une autre idée … rester sur quelque chose de graphiquement cool » ; « que tout soit pixelisé en mode animé, comme dans … kinda-ecran … sur toute la hauteur du bloc … que le plugin apparaisse aussi entre ces motions … pixelisé comme sur le rendu de base … que je puisse cliquer dessus et qu'il disparaisse pour laisser place à d'autres animations … explique la gamme kinda mini … version payante … outils accessibles pour les jeunes artistes ». Open: the name « Kinda Plugin » itself (Théo unsure).
  - 2026-12-08 lead: verified and merged; Théo to look (phone scene density, outline weight).

### WEB-040 Final fixes from audit 2026-12-08c (code lot) + positioning copy
- status: waiting-theo
- role: web-design-engineer (code); copy applied by lead from the audit's ready-to-paste text
- claim: web-design-engineer run WEB-040 (tree: worktree), 2026-12-09
- mission: MSN-03
- gate: G4
- depends: WEB-039
- theo: listen — ask: final look before partners
- ask: none
- done when:
  - phone/tablet plateau: panel verb = first readable card at every scroll step (375/768); desktop verbs never cross when scrolling back; verb optically centred; outline max(1.5px, 0.028em); programme hover and aligned numbers; last card not left faded; no empty strip above the sticky panel
  - #lilt: plugin scene second; pass hint on every scene, touch wording on coarse pointers (lilt.ecran.pluginInviteTouch); plugin readable on phone (portrait crop at 2x); posters regenerated from current site.json; visible focus with label clear of the seams
  - stale code fallbacks updated; build, e2e, axe 0, Lighthouse mobile >= 95; checks failing first
- evidence: c744c51 merged; lead re-ran web-040 (all pass), web-039, web-037, web-038 checks and redesign-e2e on the merged build: all pass; design/web-040/
- history:
  - 2026-12-09 lead: created from Théo: « go pour le lot et le positionnement, Par contre, la phrase d'accueil de base, elle était très bien. » (2026-12-08). Copy applied by lead: positioning 1,2,4–7,9–16 of design/audit-2026-12-08c/ines-marie-positionnement.md (tagline kept; scene 2 kept as Théo chose it), Gaspard F2, F3, F4, F7, N3, pluginInviteTouch.
  - 2026-12-09 lead: verified and merged; Théo: « c'est le cap, mets-le au futur » applied (048b2bb). Waiting Théo's final look.

### WEB-041 Motion finish: one motion system, transform/opacity only, line reveals, magnetic CTAs
- status: waiting-theo
- role: web-design-engineer
- claim: web-design-engineer run WEB-041 (tree: worktree), 2026-12-09
- mission: MSN-03
- gate: G4
- depends: WEB-040
- theo: listen — ask: does the site now feel as clean as the reference?
- ask: none
- done when:
  - one set of motion tokens (easings, durations, staggers) used by every reveal; only transform and opacity animated (surlignage bar exempt, it is the signature)
  - section titles reveal line by line from a mask; blocks reveal in batches; hero has one intro timeline; footer logo scrubbed; ticker speeds up with scroll velocity; CTAs magnetic on fine pointers
  - reduced motion = everything visible at once; no-JS = everything visible; CLS 0; no new dependency unless justified
  - build, all checks, e2e, axe 0, Lighthouse mobile >= 95
- evidence: c97579f merged; agent stopped by Théo before its last run, lead finished on Théo's « continue » (2026-12-09): web-041 checks 10 FAIL before -> all pass; web-037/038/039/040 all pass; redesign-e2e all pass (axe 0); Lighthouse mobile perf 100, a11y 100, BP 100, LCP 1.4 s, CLS 0, TBT 40 ms; no new dependency; design/web-041/
- history:
  - 2026-12-09 lead: created from Théo: « appliquer cette propreté dans le site de kinda » (2026-12-09), reference = a private preview (WordPress theme with GSAP 3.15 + ScrollTrigger + Lenis); timings read by lead.
  - 2026-12-09 lead: verified and merged; waiting Théo's look.

### WEB-042 « Cinq murs »: three new independent directions (idea and look), no pixels
- status: done
- role: web-art-director
- claim: web-art-director run WEB-042 (design/ only), 2026-12-09
- mission: MSN-03
- gate: G4
- depends: none
- theo: decide — ask: which direction (or none)?
- ask: none
- done when:
  - 3 independent directions in design/web-042/, each a self-contained HTML mock-up (1440 + 390) with real copy, no pixel/LED; at least one questions the idea itself (e.g. merged with the roadmap)
  - French comparison for Théo, anti-template check, build cost
- evidence: design/web-042/{a-affiche,b-console,c-carrousel}/ (HTML + PNG 1440/390, shot by lead), design/web-042/comparatif.md; AD recommends A
- history:
  - 2026-12-09 lead: from Théo « le rendu visuel et l'idée générale est pas ouf pour : Cinq murs, une branche pour chacun » (2026-12-09).
  - 2026-12-09 lead: Théo on A/B/C: « je veux un rendu plus "epuré" et "minimaliste" » (2026-12-09). None chosen; WEB-044 asks for minimal directions.

### WEB-043 Kinda Plugin block: taller, scenes ported from kinda-ecran
- status: waiting-theo
- role: web-design-engineer
- claim: web-design-engineer run WEB-043 (tree: worktree), 2026-12-09
- mission: MSN-03
- gate: G4
- depends: WEB-041
- theo: listen — ask: does it now feel like kinda-ecran?
- ask: none
- done when:
  - the block is taller (at least one full viewport on every screen, no 960 px cap)
  - the scenes reuse kinda-ecran's own scene code and helpers (logo apparition, tramage, signal rose, pixels, licorne, hyperespace, motif, tempo, actus-style labels and bandeau), carrying the lilt.ecran copy; the pixelated plugin scene and click-to-pass kept
  - all existing checks adapted and passing; e2e, axe 0, Lighthouse mobile >= 95
- evidence: 638edf3 merged (33e28c1) on top of WEB-044 A; lead re-ran web-038/039/040/041/043 checks and redesign-e2e on the merged build: all pass; design/web-043/sheet-1440.png, sheet-375.png
- history:
  - 2026-12-09 lead: from Théo « pour la partie kinda plugins ça pourrait être plus haut et amélioré … Revoir les animations et partir vraiment sur celle de kinda-ecran » (2026-12-09).
  - 2026-12-09 lead: verified and merged; open: keep or drop « 124 BPM »; rounded card in Motif and pill étiquettes are kinda-ecran's own.

### WEB-044 « Cinq murs »: three minimal, épuré directions
- status: done
- role: web-art-director
- claim: web-art-director run WEB-044 (design/ only), 2026-12-09
- mission: MSN-03
- gate: G4
- depends: WEB-042
- theo: decide — ask: which minimal direction?
- ask: none
- done when:
  - 3 minimal directions in design/web-044/ (HTML 1440 + 390, real copy), each with few elements, much white space, no decoration, no pin, no pixels
  - French comparison
- evidence: design/web-044/{a-trois-temps,b-cinq-verbes,c-la-phrase}/ (HTML + PNG 1440/390, shot by lead), comparatif.md; AD recommends A
- history:
  - 2026-12-09 lead: from Théo « je veux un rendu plus "epuré" et "minimaliste" » (2026-12-09).
  - 2026-12-09 lead: Théo « go A » (2026-12-09). Built by lead: Services + roadmap merged into « Trois temps » (#ou-on-va, Awards.astro, soft), Services/plateau code and web-037 checks removed, nav « Où on va » dropped, Lilt seams recoloured; web-038/039/040/041 checks and e2e pass.

### WEB-045 Alternative version of the site built with GSAP, Lenis and React Bits (+ 21st.dev)
- status: waiting-theo
- role: web-design-engineer
- claim: web-design-engineer run WEB-045 (tree: worktree, branch proto/designer-tools), 2026-12-09
- mission: MSN-03
- gate: G3
- depends: none
- theo: listen — ask: does the alternative look designer-made, better than the current one?
- ask: none
- done when:
  - a separate alternative of the whole one-page site on its own branch, same content (site.json), current site untouched
  - GSAP (+ ScrollTrigger) for motion, Lenis for scroll, React Bits components (text, backgrounds, buttons) through Astro React islands, 21st.dev where it helps
  - charter, pixels only in the Kinda Plugin block, positioning and W-005 respected; no third-party requests at runtime; reduced motion and no-JS readable
  - build, e2e, axe 0, Lighthouse mobile >= 90; screenshots and a short screen recording
- evidence: branch proto/designer-tools 0ec558b; lead rebuilt it and re-ran tests/web-045-shots.mjs and redesign-e2e (all pass, axe 0); Lighthouse mobile 99/100/100 (agent); design/web-045/ on that branch; served on 127.0.0.1:4400 for Théo
- history:
  - 2026-12-09 lead: from Théo: « refais plutôt une autre version de mon site, une version alternative … en utilisant ces 3 outils … GSAP … Lenis … React Bits … petit bonus 21st.dev » (2026-12-09).
  - 2026-12-09 lead: verified; 21st.dev not used (needs Tailwind + framer-motion). Théo compares 4321 (current) and 4400 (alternative).

### WEB-046 Rethink the whole site from 21st.dev blocks + React Bits (GSAP, Lenis), KINDA art direction kept
- status: waiting-theo
- role: web-design-engineer
- claim: web-design-engineer run WEB-046 (tree: worktree, branch proto/blocks-21st), 2026-12-10
- mission: MSN-03
- gate: G3
- depends: WEB-045
- theo: listen — ask: does the rethought site feel designer-made while staying KINDA?
- ask: none
- done when:
  - a new version of the whole one-page site on its own branch, structure rethought from 21st.dev section blocks and React Bits components, motion with GSAP + ScrollTrigger, scroll with Lenis
  - KINDA art direction kept (palette, Archivo Narrow, logo, étoile, licorne, surlignage ≤ 3), pixels only in the Kinda Plugin block, positioning and W-005; copy from site.json
  - build, e2e, axe 0, Lighthouse mobile >= 90; screenshots per section at 1440/375; notes listing every block/component used and what was changed
- evidence: branch proto/blocks-21st b03d28a + 24686fa (lead: hero badge used the old exclusive site.role, replaced by the positioning line); lead rebuilt and re-ran web-046-shots and redesign-e2e (all pass); fonts checked after load (Archivo Narrow; agent shots were taken before font load); served on 127.0.0.1:4410
- history:
  - 2026-12-10 lead: from Théo « je veux que tu refasses le site. Que tu le repenses, que tu gardes la DA … que tu te bases sur un template de solution dont je t'ai donné » and his answer « Blocs 21st.dev + React Bits » (2026-12-10).
  - 2026-12-10 lead: verified. 21st.dev registry needs an account key; blocks taken from the same authors' public MIT sources (twblocks, Aceternity). Asset wish list in design/web-046/notes.md.

### WEB-047 Kinda Plugin block: clean transitions, starfield + living logo, no Actus/Motif
- status: waiting-theo
- role: web-design-engineer
- claim: web-design-engineer run WEB-047 (tree: worktree from proto/elias-vent), 2026-12-10
- mission: MSN-03
- gate: G4
- depends: WEB-043
- theo: listen — ask: does the block now feel right?
- ask: none
- done when:
  - no pixel checkerboard seams: clean straight edges between #lilt and its neighbours
  - one continuous hyperespace starfield behind every scene; the KINDA logo alive in the centre (kinda-ecran's first scenes: Apparition, Respiration, Tracé, Tramage); short messages from lilt.ecran around it; Kinda Mini clearly featured (KINDA mini lockup, Mini Lilt)
  - Actus look removed (étiquettes, highlighted titles, scrolling bandeau, glitch), Motif card removed
  - plugin scene and click-to-pass kept; checks adapted and passing; e2e, axe 0, Lighthouse mobile >= 95
- evidence: branch web-047-lilt ae74cde merged into proto/elias-vent and proto/blocks-21st; lead re-ran web-038/039/040/041/043/047 checks and e2e on proto/elias-vent, and web-046/047 + e2e on proto/blocks-21st: all pass; design/web-047/sheet-1440.png
- history:
  - 2026-12-10 lead: from Théo (2026-12-10): « la transition … un peu sèche … le damier de pixels en transition, je suis pas fan, faudrait peut-être une transition juste nette » ; « les étoiles en fond … on va très vite dans l'espace … et juste le logo qui bouge au milieu, on pourrait avoir des petits messages » ; « le truc breaking news … je déteste … La carte kinda, ça dégage. Il faut essayer de garder les premières animations de kinda écran. Et évidemment mettre en avant kinda mini ».
  - 2026-12-10 lead: verified and merged into both versions; open: put Kinda Mini ahead of the plugin in the loop (copy order).

### WEB-048 Kinda Plugin block: simpler loop
- status: waiting-theo
- role: lead
- claim: lead, 2026-12-10, tree: proto/elias-vent
- mission: MSN-03
- gate: G4
- depends: WEB-047
- theo: listen — ask: simple enough now?
- ask: none
- done when:
  - loop = KINDA MINI > the plugin > MINI LILT > ET DEMAIN (KINDA LILT); nom, but and gestes scenes removed from lilt.ecran
  - two logo motions only (Tracé, Respiration); Apparition, Tramage, Licorne code removed
  - checks adapted (fewer scenes) and passing; e2e passing
- evidence: lead ran web-038/039/040/041/043/047 checks and e2e on proto/elias-vent: all pass; design/web-048/sheet-1440.png, sheet-375.png
- history:
  - 2026-12-10 lead: from Théo (2026-12-10): « rend plus simple la partie kinda plugins ». Built and verified by the lead (small change).

### WEB-049 Kinda Plugin block: four slides (logo, Kinda Mini, plugin, effects)
- status: waiting-theo
- role: lead
- claim: lead, 2026-12-11, tree: proto/elias-vent
- mission: MSN-03
- gate: G4
- depends: WEB-048
- theo: listen — ask: does the four-slide loop and its copy feel right?
- ask: none
- done when:
  - loop = logo (KINDA mini alone, centred, Tracé) > quoi (text: what Kinda Mini is) > plugin > effets (text: Pitch, Gloss, Halo, Wide, Stutter); stars behind every slide; ET DEMAIN and Respiration removed
  - text slides are grand + petit only, centred; reduced-motion still and posters = the logo slide
  - checks adapted and passing; e2e passing; build passing
- evidence: lead ran web-038/039/040/041/043/047 checks and redesign-e2e on proto/elias-vent (dev server): all pass; posters regenerated; design/web-049/sheet-1440.png, sheet-375.png; merged into proto/blocks-21st.
- history:
  - 2026-12-11 lead: from Théo (2026-12-11): « pour la première slide, tu mettes juste le logo kinda mini au milieu avec l'animation un peu cool avec les étoiles derrière. Deuxième slide … un texte qui explique un peu ce que c'est kinda mini. Ensuite, tu montres le plugin. Et ensuite, tu expliques les fonctionnalités du plugin … Reste simple sur la deuxième et la quatrième slide ». Built and verified by the lead (small change). Copy written by the lead from site.json's existing claims (gratuit, sans compte ni carte, bientôt); web-content not consulted.
