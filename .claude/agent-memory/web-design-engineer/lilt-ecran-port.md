---
name: lilt-ecran-port
description: How the #lilt LED block runs kinda-ecran scenes (logical canvas, Worker font, isolation-safe shell use)
metadata:
  type: project
---

2026-12-09 WEB-043: #lilt scenes are kinda-ecran's own code (src/scripts/ecran/scenes.js), drawn on a logical canvas ~256 px wide (k = round(gridW/256) LEDs per px) then upscaled; plugin scene + pass hint stay at full grid (`fin: true`). Archivo Narrow must be loaded inside the Worker (FontFace from @fontsource ?url) or étiquettes/surlignes measure with the fallback.

**Why:** Théo wanted "vraiment" kinda-ecran's motions; its constants assume 256x144, so a logical canvas lets the code be copied almost verbatim.

**How to apply:** new scenes: write them in kinda-ecran units, place copy with zone()/partage(); contact sheets via tests/web-043-checks.mjs (shoots at 4.3 s, keep glitch bursts out of that window).

Worktree isolation: the harness refuses compound shell commands with variables/heredocs+pipes; put scripts in the scratchpad and run them with plain commands.
