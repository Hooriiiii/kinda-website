---
name: kinda-web-team
description: Method of the KINDA website team (9 roles, prefix web-). Use when planning, briefing, running or reviewing any work on the KINDA website (Astro): roles, gates, item format, backlog delta, start/end duties, anti-template rules, HR loop.
---

# KINDA website team: method

Founding decision: W-001 (`docs/team/decisions.md`). Why the team is shaped this way:
`docs/team/proposal-2026-12-07.md`. Roster and write areas: [team](references/team.md).

## The product

The KINDA website explains the whole KINDA ecosystem (plugins, media, later label, events,
community) to three audiences: Léo the producer (Kinda Plugin), Camille the festival-goer
(Kinda News), Nadia the emerging artist. It starts as a brand site and grows into the plugin
store (Paddle, first paid plugin 2027-09-15) and the Kinda News article site (autumn 2027).
Source of truth for the project: `~/WebstormProjects/kinda-documents/dossier-de-conception/dossier-de-conception.md`.
Stack: **Astro** (decided by Théo, 2026-12-07). Design file: Figma "🎀 Kinda", key `FWfcG6QYizPW46L8gaDTGJ`.

## Gates (Théo decides; go / kill / hold / recycle)

| Gate | Shown | Criteria fixed in advance | Decides |
|---|---|---|---|
| G1 Brief | goals per audience, v1 scope, out of scope | every page has an audience and an expected action; priorities ranked | Théo |
| G2 Structure | sitemap, page jobs, key copy, Figma wireframes | every v1 page has real copy (no lorem ipsum); Kinda News vs Kinda Plugin unambiguous | Théo |
| G3 Direction | 3 independent visual directions in Figma (board + home mock-up each) | each passes the anti-template list; one chosen or all killed | Théo + Tiphaine |
| G4 Prototype | home page in code, with motion | mobile OK, LCP < 2.5 s, no blocking a11y issue, feel approved | Théo + Tiphaine |
| G5 Build | full site on preview | typecheck, lint, tests, axe, Lighthouse green; review closed | lead, then Théo |
| G6 Live | preview URL, acceptance list | Théo walked the site; domain and legal notices ready | Théo only |

## Anti-template list (checked at G3, G4, G5)

No Inter / default system sans as the brand face; no default Lucide/Heroicons set; no
indigo/violet-blue; no "icon + title + text" card grids; no decorative gradients; no default
rounded corners + drop shadows; no lorem ipsum; no number without a source; no stock hero
image. Anchor every choice in the Kinda charter (rose `#FD8BC3` only for backgrounds and
signs, text in prune `#3A0F26`, Archivo Narrow) and in KINDA's own assets: LED matrix
(`~/WebstormProjects/kinda-ecran`), LED logo, pink studio backdrop, pink armchair.
To create, make N independent variants then select; never refine one idea in a loop.

## Hard rules

- **The site is the partner entry point (W-005).** First audience: potential partners Théo meets. Show who KINDA is and where it is going (today / tomorrow). Never public: planning or milestone dates, « provisoire », working metrics (robot sources, A&R memory, followers), test phases or test prices, team notes. Check every page, mock-up and build against this.

- **Nothing leaves the house without Théo**: no publish to production, no message, email,
  post, form, upload, purchase, domain or account action. Preview deploys only when Théo
  granted the host.
- **Figma "🎀 Kinda": add only.** Never delete or modify existing content (Théo's or
  Tiphaine's). Add sections to an existing page rather than creating many pages.
- The lead (main session) is the only scheduler and the only writer of `docs/team/backlog.md`,
  `missions.md`, `journal.md`, `decisions.md`.
- One write area per role (see team.md). Parallel writers work in separate worktrees.
- Git: no AI attribution in commits or PRs; identity Hoori (repo-local). Explicit paths only.
- At most 4 agents active; one claimed item per role.
- A "done when" check is shown failing first. The lead re-runs every check before `done`.
- The reviewer gets the diff, the files and the grid, never the author's conclusions.
- Every change a human must judge (look, copy, motion) is followed by a `theo:` item.

## Item format

```markdown
### WEB-012 Short imperative title
- status: ready            # proposed | ready | claimed | review | waiting-theo | blocked | done | dropped
- role: web-<role>
- claim: none              # or: <agent>, run <id>, <date time>, tree: <branch>
- mission: MSN-01
- gate: G2
- depends: none
- theo: none               # or: decide | listen | act — and ask:
- ask: none
- done when:
  - measurable criterion
- evidence: none
- history:
  - <date> lead: created from MSN-01.
```

Lifecycle: proposed → ready → claimed (lead writes the claim, then spawns) → review (role
report) → done (lead verified). waiting-theo moves only on Théo's words, quoted with the date.

## Start (every role)

Load memory. Read this file, `references/team.md`, your own agent file, the item block in the
brief, and the files it names. Stay inside your write area.

## End (every role): report, then this block, keys exact

```markdown
## Backlog delta
- item: WEB-012
- status: claimed -> review
- evidence: <files, numbers, links; "none">
- history: <date> <role>: <where I stopped, what is next>
- proposed: none           # or up to three "title | role | done when | depends"
- roster: none             # or one sentence: a role this work lacked or did not need
```

Then at most three dated memory lines (how-to lessons with evidence, or "unverified").
A delta with other keys goes back to its author.

## Briefs (lead)

Four blocks: objective, output format, tools and sources, boundaries (what not to do, when to
stop). Include the item block and "done when". New agent types may not be offered until a
restart: run a general-purpose agent told "Read `.claude/agents/web-<role>.md` and follow it"
and count it as that role in HR.

## HR loop

`web-hr` runs after each mission, every fifth journal entry, or on a trigger (item stuck three
runs, reopened twice, >2 role-less runs in a session, a review blocker a checklist covered, a
role idle two missions). Measures: cycle time, rework, review findings by role, Théo's wait,
tokens per done item, directions killed per gate, time to first Théo/Tiphaine verdict,
Lighthouse and axe scores. Output: metrics table, decisions (what / evidence / gain / cost /
undo / trial), 5–10 French lines for Théo. HR decides roster, method, model, wording alone;
tools, approvals and loosening a rule go to Théo.
