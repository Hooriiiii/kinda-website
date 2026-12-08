// The KINDA signature: each `mark.surlignage` is drawn once like a marker stroke
// (clip-path, 0.42 s, global.css), after its words, marks of one heading 140 ms apart:
// - hero (load reveal): from 0.8 s after the script starts, once the fonts are ready
//   (fallback 2.5 s), so the sentence is read first and the CTAs are already up;
// - ScrollWords headings: when the heading's `reveal:in` fires (scripts/reveal.ts),
//   just before the mark's last word settles;
// - other text: at 0.6 intersection.
// Each mark dispatches `surlignage:drawn` when its stroke ends (the figure count-up
// waits for it). Under reduced motion CSS shows the marks drawn and nothing runs here.
import { reducedMotion } from "../lib";

const MARK_MS = 420;
const GAP_MS = 140;
const WORD_MS = 550;
const STAGGER_MS = 22;

const marks = Array.from(document.querySelectorAll<HTMLElement>("mark.surlignage"));

const draw = (m: HTMLElement, delay = 0) =>
  window.setTimeout(() => {
    m.classList.add("is-drawn");
    window.setTimeout(() => m.dispatchEvent(new CustomEvent("surlignage:drawn", { bubbles: true })), MARK_MS);
  }, Math.max(0, delay));

const lastIndex = (m: HTMLElement) => {
  const words = m.querySelectorAll<HTMLElement>(".sw, .sw-load");
  const last = words[words.length - 1];
  return last ? parseInt(last.style.getPropertyValue("--i") || "0", 10) : 0;
};

if (reducedMotion()) {
  marks.forEach((m) => m.classList.add("is-drawn"));
} else if (marks.length) {
  const t0 = performance.now();
  const byRoot = new Map<HTMLElement, HTMLElement[]>();
  const plain: HTMLElement[] = [];
  const hero: HTMLElement[] = [];

  for (const m of marks) {
    if (m.querySelector(".sw-load")) hero.push(m);
    else {
      const root = m.closest<HTMLElement>("[data-reveal]");
      if (root) byRoot.set(root, [...(byRoot.get(root) ?? []), m]);
      else plain.push(m);
    }
  }

  if (hero.length) {
    let started = false;
    const go = () => {
      if (started) return;
      started = true;
      const spent = performance.now() - t0;
      hero.forEach((m, k) => draw(m, 800 + k * GAP_MS - spent));
    };
    document.fonts?.ready.then(go);
    window.setTimeout(go, 2500);
  }

  byRoot.forEach((ms, root) => {
    const run = () => ms.forEach((m, k) => draw(m, lastIndex(m) * STAGGER_MS + WORD_MS * 0.8 + k * GAP_MS));
    if (root.classList.contains("is-in")) run();
    else root.addEventListener("reveal:in", run, { once: true });
  });

  if (plain.length) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          draw(e.target as HTMLElement);
          io.unobserve(e.target);
        }),
      { threshold: 0.6 }
    );
    plain.forEach((m) => io.observe(m));
  }
}

export {};
