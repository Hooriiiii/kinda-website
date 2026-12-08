// Behaviour for Services.astro, « Le plateau » (WEB-037): one index drives the LED screen, the
// lower-third (bandeau), the programme (aria-current, ■) and the ticks, in the same frame.
//
// A switch has two phases. Exit (EXIT ms): the shown bandeau wipes out to the left and the screen's
// word dissolves; nothing else changes, so everything still names the old branch. Commit: the index
// moves for all four at once, the new bandeau wipes in from the left and the new word dithers on.
// Scroll that moves on during an exit only changes the target; the commit takes the latest one.
// So a name never sits next to another branch's card, and two bandeaux are never readable at once.
// Reduced motion: commit at once, no wipe, no dither.
//
// Desktop (>= 810 x 600, JS): the stage pins, scroll progress picks the target; programme buttons
// scroll to their slice (click, or keyboard focus). Phone / tablet: no pin; the screen is sticky and
// the bandeau that reaches its bottom edge is the target. Without JS nothing here runs: every
// bandeau is shown under its verb and the screen shows the first verb (build-time LED).
import { onScrollFrame, scrollToY, reducedMotion } from "../lib";

const EXIT = 180;
const ENTER = 320;

type Ecran = {
  taille(w: number, h: number, dpr: number): void;
  sortir(d: number): void;
  entrer(i: number, d: number): void;
  figer(): void;
  mesure(): { pas: number; caps: number[]; lignes: number[] };
};
// Phone / tablet: a bandeau fades out as its top slides under the sticky screen (fully gone 32 px
// under it), so no half-read card or empty rose-50 strip shows under the screen (WEB-038).
const FADE_FROM = 8;
const FADE_TO = -32;

const root = document.querySelector<HTMLElement>("[data-plateau]");
if (root) {
  const section = root.closest<HTMLElement>("section")!;
  const pin = window.matchMedia("(min-width: 810px) and (min-height: 600px)");
  const calme = reducedMotion();
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-prog]"));
  const tiers = Array.from(root.querySelectorAll<HTMLElement>("[data-branch]"));
  const ticks = Array.from(root.querySelectorAll<HTMLElement>("[data-tick]"));
  const leds = Array.from(root.querySelectorAll<SVGElement>("[data-led]"));
  const screen = root.querySelector<HTMLElement>("[data-ecran]")!;
  const n = tiers.length;
  let shown = 0; // the committed index: the one every part shows
  let target = 0;
  let exiting = 0; // timer id while a bandeau is leaving
  let ecran: Ecran | null = null;
  let onScreen = false; // the screen in the viewport: only then do the wipe and the dither run

  const commit = (i: number) => {
    shown = i;
    screen.dataset.index = String(i);
    leds.forEach((l) => l.classList.toggle("is-on", Number(l.dataset.led) === i));
    tiers.forEach((t, k) => {
      t.classList.remove("is-off");
      t.classList.toggle("is-on", k === i);
    });
    buttons.forEach((b, k) => {
      if (k === i) b.setAttribute("aria-current", "true");
      else b.removeAttribute("aria-current");
    });
    ticks.forEach((t, k) => t.classList.toggle("is-done", k <= i));
    ecran?.entrer(i, calme || !onScreen ? 0 : ENTER);
  };

  const request = (i: number) => {
    target = i;
    if (exiting || i === shown) return;
    // mobile list (no pin): every bandeau stays readable in the flow, only the screen and the
    // programme follow; no exit phase.
    if (calme || !pin.matches || !onScreen) { commit(i); return; }
    tiers[shown].classList.add("is-off");
    tiers[shown].classList.remove("is-on");
    ecran?.sortir(EXIT);
    exiting = window.setTimeout(() => {
      exiting = 0;
      commit(target);
    }, EXIT);
  };

  // ---- where are we? ----
  const progress = () => {
    const rect = root.getBoundingClientRect();
    const total = Math.max(root.offsetHeight - window.innerHeight, 1);
    return { rect, total, p: Math.min(Math.max(-rect.top, 0), total) / total };
  };
  const sticky = root.querySelector<HTMLElement>("[data-mast]")!;
  onScrollFrame(() => {
    if (pin.matches) {
      request(Math.max(0, Math.min(n - 1, Math.floor(progress().p * n * 0.999))));
    } else {
      // the bandeau whose top has passed the screen's bottom edge (plus a little) is the target
      const mr = sticky.getBoundingClientRect();
      const line = mr.bottom + 24;
      const bar = parseFloat(getComputedStyle(sticky).top) || 0;
      sticky.classList.toggle("is-stuck", mr.top <= bar + 0.5 && root.getBoundingClientRect().bottom > mr.bottom);
      let i = 0;
      tiers.forEach((t, k) => {
        const top = t.getBoundingClientRect().top;
        if (top <= line) i = k;
        const o = Math.max(0, Math.min(1, (top - mr.bottom - FADE_TO) / (FADE_FROM - FADE_TO)));
        t.style.opacity = o >= 1 ? "" : o.toFixed(3);
      });
      request(i);
    }
  });
  pin.addEventListener("change", () => {
    if (pin.matches) tiers.forEach((t) => { t.style.opacity = ""; });
    window.clearTimeout(exiting);
    exiting = 0;
    commit(target);
  });

  // ---- programme: buttons scroll to their slice ----
  const go = (i: number) => {
    if (!pin.matches) return;
    const { rect, total } = progress();
    const y = window.scrollY + rect.top + ((i + 0.5) / n) * total;
    if (Math.abs(y - window.scrollY) > 2) scrollToY(y);
  };
  buttons.forEach((b, i) => {
    b.addEventListener("click", () => go(i));
    b.addEventListener("focus", () => { if (b.matches(":focus-visible")) go(i); });
  });

  // ---- the LED screen: imported about one viewport before, paused off-screen ----
  const canvas = screen.querySelector<HTMLCanvasElement>("canvas");
  if (canvas) {
    const mots = tiers.map((t) => t.dataset.verbe || "");
    const theme = section.dataset.ecranTheme || "nuit";
    const size = () => {
      const r = screen.getBoundingClientRect();
      if (!ecran) return;
      ecran.taille(r.width, r.height, window.devicePixelRatio || 1);
      // read by tests/web-038-checks.mjs: LED pitch and cap height of each verb, CSS px
      const m = ecran.mesure();
      screen.dataset.ledPas = String(m.pas);
      screen.dataset.ledCaps = m.caps.join(",");
    };
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      import("../ecran/plateau.js").then(({ creerPlateau }) => {
        ecran = creerPlateau(canvas, { mots, theme, calme }) as Ecran;
        ecran.entrer(shown, 0);
        size();
        new ResizeObserver(size).observe(screen);
        screen.classList.add("is-live");
      }).catch(() => { /* the build-time LED word stays */ });
    }, { rootMargin: "100% 0px" });
    near.observe(screen);
  }
  // off-screen: no animation frames; the word is set at once
  new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    if (!onScreen) ecran?.figer();
  }).observe(screen);
}
