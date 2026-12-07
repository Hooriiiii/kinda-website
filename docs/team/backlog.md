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
- status: claimed
- role: web-content
- claim: web-content, run 3, 2026-12-07, tree: main
- mission: MSN-01
- gate: G2
- depends: WEB-002
- theo: listen
- ask: none
- done when:
  - content/ holds real copy for every v1 page of the chosen sitemap (option B, W-004), 2–3 headline variants for home, plugins and news
- evidence: run 2: 21 page files + content/README.md (verified: 22 files, meta_title present on all, filler word 0). Recycled by W-005: copy must drop internal planning, dates, metrics.
- history:
  - 2026-12-07 lead: created from MSN-01.
  - 2026-12-07 web-content run 2: all v1 copy written.
  - 2026-12-07 lead: recycled after W-005 (partner entry point); run 3 revises.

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
- status: claimed
- role: web-researcher
- claim: web-researcher, run 2, 2026-12-07, tree: main
- mission: MSN-01
- gate: G2
- depends: WEB-001
- theo: none
- ask: none
- done when:
  - docs/research/seo-2026-12-07.md: keyword map FR + EN per v1 page with search intent and difficulty signal; who ranks today for the key queries; evidence (graded) on subdomains vs subfolders; technical SEO checklist for Astro; ≥ 6 subgenre media sites
- evidence: none
- history:
  - 2026-12-07 lead: created from WEB-001 delta.
  - 2026-12-07 lead: widened and claimed after W-006 (SEO priority).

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
