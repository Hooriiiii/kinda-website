# Decisions

## W-001 Team of the KINDA website (2026-12-07)

- Decision: the KINDA website is built by a multidisciplinary product team of nine roles (web-product, web-researcher, web-content, web-art-director, web-design-engineer, web-platform-engineer, web-qa, web-reviewer, web-hr) working through six gates (G1 brief, G2 structure, G3 direction, G4 prototype, G5 build, G6 live), with three independent visual directions before any production code. Tiphaine and Théo decide the art direction.
- Why: docs/team/proposal-2026-12-07.md (GOV.UK service teams, Vercel design engineering, studio practice, Atomic Design, research on design homogenisation in vibe-coded sites).
- Théo: « Oui je valide les 9 rôles » (2026-12-07).

## W-002 Stack: Astro (2026-12-07)

- Théo: « on part sur Astro » (2026-12-07).

## W-003 Mock-ups in Figma before code (2026-12-07)

- Théo: « Fait une maquette sur Figma dans un premier temps non ? » Wireframes (G2) and visual directions (G3) are made in Figma "🎀 Kinda", add-only, before G4 code.

## W-004 Sitemap option B, Kinda Mini provisional page, languages (2026-12-07)

- Théo chose (2026-12-07, question form): « B : portail + 2 sous-domaines » (kinda.xx portal, plugins.kinda.xx, news.kinda.xx, thin « KINDA › Plugin | News » bar); « Page provisoire » for Kinda Mini on 2026-12-20 at its final address, replaced after G3; « FR + EN plugins » (Kinda Plugin universe in FR and EN, Kinda News in French).

## W-005 The site is the partner entry point, not an internal document (2026-12-07)

- Théo (2026-12-07): « j'ai l'impression que tu as mis des trucs qui sont pas faits pour être vus par des gens qui pourraient devenir nos partenaires. Genre si je rencontre des gens, je veux juste avoir un point d'entrée qui est mon site web, qui montre un peu vers là où on veut aller. Là, t'as mis carrément le planning du Notion, donc ça n'a aucun sens de mettre ça. »
- Rule: first audience = potential partners Théo meets. The site says who KINDA is and where it is going (today / tomorrow). Never public: planning, milestone dates, « provisoire », working metrics (robot sources, A&R memory, followers), test phases and test prices, team process notes.

## W-006 Design "cool but simple"; SEO is a priority (2026-12-07)

- Théo (2026-12-07): « Il faudrait quand même un truc un peu cool mais simple pour le design. Et focus sur la SEO »
- Design: each G3 direction = a simple base plus one memorable signature element (e.g. the LED matrix), restraint everywhere else; scored on "cool" and "simple" at G3.
- SEO: becomes a G2 and G5 criterion (keyword map per page, technical SEO, performance). Open question raised by the lead: subdomains (W-004) vs subfolders for SEO.

## W-007 Moodboard choice: A for the site, B for Kinda Plugin in the Lilt style (2026-12-07)

- Théo (2026-12-07): « A c'est cool. B pour kinda plugin et fait qu'il fit avec le desig de Kinda mini lilt. »
- Portal and Kinda News: ambiance A (pink, simple: large rose flats, few elements, music as the central object), charter colours (rose-50/100/500, prune-900 text).
- Kinda Plugin: ambiance B (LED / dot matrix) built on the Kinda Mini Lilt interface: night prune #2a0a1b background, glowing pink "Goutte" lights (component 439:4), Logo KINDA (413:1926), uppercase Archivo Narrow labels. G3 becomes one direction per universe, shown as colour mock-ups for Théo and Tiphaine.

## W-008 Follow the Figma brandboard (2026-12-07)

- Théo (2026-12-07): « et il faut suivre le branding qui est mis en place dans le figma ».
- The Figma brandboard (🎨 Marque · Brandboard) is the source of truth for the site: light brand (pale and rose backgrounds, prune ink text, mauve navigation), prune nuit only for rare dark surfaces, Archivo Narrow Regular with KINDA/* text styles, brand components (logos, licorne, étoile, surlignage, étiquette, carte). Rules and assets: design/brand/brand-figma.md, public/brand/. Refines W-007: the Lilt night look is kept only where the brand already uses it (Kinda Plugin LED).

## W-009 Simple one-page vitrine centred on the vision (2026-12-07)

- Théo (2026-12-07): « Pour l'instant il faut rester simple car je n'ai pas beaucoup d'assets, il faut juste mettre en avant la vision. Site vitrine. »
- v1 is a simple showcase, ideally one page: mission, five obstacles → five branches, today / tomorrow, values, contact. Built from type and the Figma brand components, with at most one or two real visuals. Image-hungry template parts are removed or replaced. Store, Kinda News article site and per-universe sites stay later.

## W-010 Copy answers (2026-12-07)

- Théo (2026-12-07): « on tutoie, mailto pour le contact, bientôt pour Kinda Mini, pas dancin dead. Bientot, oui pour les chiffres. team.at.kinda@gmail.com »
- Tutoiement everywhere, partners included. Contact = mailto link to team.at.kinda@gmail.com (no form). Kinda Mini shown as « Bientôt ». Dancing Dead Records not named on the site. Sourced figures may be published with their source (e.g. Cour des comptes 82,6 %).
