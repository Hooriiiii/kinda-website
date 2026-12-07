---
name: vitrine-scope-2026-12-07
description: Théo's 2026-12-07 scope for the site — simple one-page showcase centred on the vision, few assets; Figma surlignage signature; where copy lives in the Elias Vent prototype
metadata:
  type: project
---

Théo, 2026-12-07: « rester simple… mettre en avant la vision. Site vitrine. » One page: mission, five obstacles → five branches (Créer / Être vu / Sortir / Se rencontrer / Jouer), aujourd'hui / demain, values, contact. Fewer, stronger words; no copy that depends on images. Brand follows Figma (design/brand/brand-figma.md): highlight 1–2 key words per headline (« surlignage »).

**Why:** few assets exist; the site is the partner entry point (see [[w005-public-copy-rule]]).

**How to apply:** displayed copy lives in src/content/site.json + src/content/projects/*.md (project `overview` doubles as meta description, keep < 155); variants, surlignage and meta go in content/portail/vitrine.fr.md. Team notes in project files go in YAML `#` comments, never in the Markdown body (the body renders on the page).
