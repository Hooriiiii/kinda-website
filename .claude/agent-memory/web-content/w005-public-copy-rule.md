---
name: w005-public-copy-rule
description: W-005 rule for KINDA site copy — partner-facing, today/tomorrow without dates; where internal dates/metrics/IDs go instead
metadata:
  type: feedback
---

Site copy is the entry point Théo shows partners he meets: who KINDA is, aujourd'hui / demain, one direct contact. Never in visible text: milestone dates, calendar, « provisoire », working metrics (144 sources, 4 893 artistes, posts, abonnés), test phases or test prices (29 €), team notes, item/claim IDs, « robot » (write « outil de veille »).

**Why:** Théo, 2026-12-07 (W-005): « t'as mis carrément le planning du Notion, donc ça n'a aucun sens ». Run 2 copy had a dated timeline and robot metrics on the portal.

**How to apply:** put dates, C-xx, KB-xx, question numbers in HTML comments or front matter; keep only [À FOURNIR/À CONFIRMER/À DÉCIDER] brackets without dates in text. Verify by grepping 2026|2027|provisoire|robot|144|4 893|test|29 ?€|question [0-9]|C-[0-9] and checking every hit is in a comment or front matter. Related: [[web-content-copy-conventions]], [[kinda-mini-claims-source]].
