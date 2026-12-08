// Behaviour for Services.astro (five walls -> five branches).
import { onScrollFrame, scrollToY } from "../lib";

// >= 810 px (and full motion) the wrapper is --n x 60vh tall and pins a stage; scroll
// progress selects the branch. A name is a button: focus (Tab), click or Enter scrolls
// to that branch's slice, so scroll stays the source of truth and the visible Carte
// always matches the focused name. The outgoing Carte leaves (`.is-out`) before the
// incoming one arrives (global.css). The progress bar follows the scroll continuously.
// Below 810 px, under reduced motion, or without JS nothing pins: the Cartes stack.
const el = document.querySelector<HTMLElement>("[data-services]");
if (el) {
  const wide = window.matchMedia("(min-width: 810px) and (min-height: 641px) and (prefers-reduced-motion: no-preference)");
  const names = Array.from(el.querySelectorAll<HTMLElement>("[data-name]"));
  const panels = Array.from(el.querySelectorAll<HTMLElement>("[data-branch]"));
  const fill = el.querySelector<HTMLElement>("[data-fill]");
  const n = panels.length;
  let idx = 0;
  const outTimers = new Map<HTMLElement, number>();
  const apply = (i: number) => {
    if (i === idx) return;
    const prev = panels[idx];
    idx = i;
    names.forEach((nm, k) => {
      nm.parentElement?.classList.toggle("is-active", k === i);
      if (k === i) nm.setAttribute("aria-current", "true");
      else nm.removeAttribute("aria-current");
    });
    panels.forEach((p, k) => {
      p.classList.toggle("is-active", k === i);
      if (k === i) p.classList.remove("is-out");
    });
    if (prev && prev !== panels[i]) {
      prev.classList.add("is-out");
      window.clearTimeout(outTimers.get(prev));
      outTimers.set(prev, window.setTimeout(() => prev.classList.remove("is-out"), 200));
    }
  };
  const progress = () => {
    const rect = el.getBoundingClientRect();
    const total = Math.max(el.offsetHeight - window.innerHeight, 1);
    return { rect, total, p: Math.min(Math.max(-rect.top, 0), total) / total };
  };
  onScrollFrame(() => {
    if (!wide.matches) return;
    const { p } = progress();
    if (fill) fill.style.transform = `scaleX(${p.toFixed(4)})`;
    apply(Math.max(0, Math.min(n - 1, Math.floor(p * n * 0.999))));
  });
  const go = (i: number) => {
    if (!wide.matches) return;
    const { rect, total } = progress();
    const y = window.scrollY + rect.top + ((i + 0.5) / n) * total;
    if (Math.abs(y - window.scrollY) > 2) scrollToY(y);
  };
  names.forEach((nm, i) => {
    nm.addEventListener("click", () => go(i));
    // Keyboard: the shown branch follows focus (a pointer click also focuses; same target).
    nm.addEventListener("focus", () => {
      if (nm.matches(":focus-visible")) go(i);
    });
  });
}
