---
name: web-content-copy-conventions
description: How KINDA site copy is laid out in content/ (file naming, bracket markers, README ledger) and the self-check traps found in WEB-003
metadata:
  type: project
---

Copy lives in `content/<portail|plugins|news>/<page>.<fr|en>.md`, blocks named by content type, alt text at the end, `content/README.md` holds the page list, the number ledger (source + date) and open placeholders by owner. Markers: [À FOURNIR], [À CONFIRMER], [À DÉCIDER par Théo], [C-xx]. Set up in WEB-003 on 2026-12-07 (option B, W-004).

**Why:** G2 criterion 3 greps content/ for the Latin filler word; the README itself once contained it and would have failed the check (fixed 2026-12-07). English plugin copy is written, not translated (dossier pitch "Un son qui te ressemble" reads generic in English).

**How to apply:** never write the filler word anywhere in content/, even in rules; write EN plugin pages as native copy with the same facts and placeholders. Related: [[kinda-mini-claims-source]].
