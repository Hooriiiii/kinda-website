// Behaviour for Services.astro (five walls -> five branches).
import { onScrollFrame, scrollToY } from "../lib";

// >= 810 px the wrapper is --n x 60vh tall and pins a stage; scroll progress
// selects the branch. A name is a button: click / Enter scrolls to that branch's
// slice, so scroll stays the source of truth. Below 810 px (or without JS)
// nothing pins: the Cartes stack and the name buttons are not rendered.
const el = document.querySelector<HTMLElement>("[data-services]");
if (el) {
  const wide = window.matchMedia("(min-width: 810px) and (min-height: 641px)");
  const names = Array.from(el.querySelectorAll<HTMLElement>("[data-name]"));
  const panels = Array.from(el.querySelectorAll<HTMLElement>("[data-branch]"));
  const fill = el.querySelector<HTMLElement>("[data-fill]");
  const counter = el.querySelector<HTMLElement>("[data-counter]");
  const n = panels.length;
  let idx = 0;
  const apply = (i: number) => {
    if (i === idx) return;
    idx = i;
    names.forEach((nm, k) => {
      nm.parentElement?.classList.toggle("is-active", k === i);
      if (k === i) nm.setAttribute("aria-current", "true");
      else nm.removeAttribute("aria-current");
    });
    panels.forEach((p, k) => p.classList.toggle("is-active", k === i));
    if (fill) fill.style.transform = `scaleX(${(i + 1) / n})`;
    if (counter) counter.textContent = String(i + 1).padStart(2, "0");
  };
  const progress = () => {
    const rect = el.getBoundingClientRect();
    const total = Math.max(el.offsetHeight - window.innerHeight, 1);
    return { rect, total, p: Math.min(Math.max(-rect.top, 0), total) / total };
  };
  onScrollFrame(() => {
    if (!wide.matches) return;
    apply(Math.max(0, Math.min(n - 1, Math.floor(progress().p * n * 0.999))));
  });
  names.forEach((nm, i) =>
    nm.addEventListener("click", () => {
      const { rect, total } = progress();
      scrollToY(window.scrollY + rect.top + ((i + 0.5) / n) * total);
    })
  );
}
