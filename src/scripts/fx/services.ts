// Behaviour for Services.astro, « Le plateau » (WEB-037, panel WEB-039): one index drives the verb
// panel, the lower-third (bandeau), the programme (aria-current, ■) and the ticks, in the same frame.
//
// A switch has two phases. Exit (EXIT ms): the shown bandeau wipes out to the left; nothing else
// changes, so everything still names the old branch. Commit: the index moves for all four at once,
// the new bandeau wipes in from the left, the old verb slides up out of the panel and the new one
// slides in from below (CSS, 0.35 s). Scroll that moves on during an exit only changes the target;
// the commit takes the latest one. So a name never sits next to another branch's card, and two
// bandeaux are never readable at once. Reduced motion: commit at once, no wipe, no slide.
//
// Desktop (>= 810 x 600, JS): the stage pins, scroll progress picks the target; programme buttons
// scroll to their slice (click, or keyboard focus). Phone / tablet: no pin; the panel is sticky and
// the bandeau that reaches its bottom edge is the target. Without JS nothing here runs: every
// bandeau is shown under its verb and the panel shows the first verb.
import { onScrollFrame, scrollToY, reducedMotion } from "../lib";

const EXIT = 180;
// Phone / tablet: a bandeau fades out as its top slides under the sticky screen (fully gone 32 px
// under it), so no half-read card or empty rose-50 strip shows under the screen (WEB-038).
const FADE_FROM = 8;
const FADE_TO = -32;

const root = document.querySelector<HTMLElement>("[data-plateau]");
if (root) {
  const pin = window.matchMedia("(min-width: 810px) and (min-height: 600px)");
  const calme = reducedMotion();
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-prog]"));
  const tiers = Array.from(root.querySelectorAll<HTMLElement>("[data-branch]"));
  const ticks = Array.from(root.querySelectorAll<HTMLElement>("[data-tick]"));
  const mots = Array.from(root.querySelectorAll<HTMLElement>("[data-mot]"));
  const screen = root.querySelector<HTMLElement>("[data-ecran]")!;
  const n = tiers.length;
  let shown = 0; // the committed index: the one every part shows
  let target = 0;
  let exiting = 0; // timer id while a bandeau is leaving
  let onScreen = false; // the panel in the viewport: only then do the wipe and the slide run

  const commit = (i: number) => {
    // the verb that leaves slides up (only if it was showing and the panel is seen)
    mots.forEach((m, k) => {
      m.classList.toggle("is-up", k === shown && k !== i && onScreen && !calme);
      m.classList.toggle("is-on", k === i);
    });
    shown = i;
    screen.dataset.index = String(i);
    tiers.forEach((t, k) => {
      t.classList.remove("is-off");
      t.classList.toggle("is-on", k === i);
    });
    buttons.forEach((b, k) => {
      if (k === i) b.setAttribute("aria-current", "true");
      else b.removeAttribute("aria-current");
    });
    ticks.forEach((t, k) => t.classList.toggle("is-done", k <= i));
  };

  const request = (i: number) => {
    target = i;
    if (exiting || i === shown) return;
    // mobile list (no pin): every bandeau stays readable in the flow, only the screen and the
    // programme follow; no exit phase.
    if (calme || !pin.matches || !onScreen) { commit(i); return; }
    tiers[shown].classList.add("is-off");
    tiers[shown].classList.remove("is-on");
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

  // off-screen: the verb is set at once
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }).observe(screen);
}
