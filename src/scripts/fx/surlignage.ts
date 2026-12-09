// The KINDA signature: each `mark.surlignage` is drawn once like a marker stroke (clip-path, 0.42 s,
// global.css), when its title's `reveal:in` fires (scripts/reveal.ts, the hero's on load), once its
// line has nearly landed; marks of one title 140 ms apart. Every mark sits in a ScrollWords title.
// Under reduced motion CSS shows the marks drawn and nothing runs here.
import { reducedMotion } from "../lib";

const LINE_MS = 90; // --stagger-line
const LANDED_MS = 550; // an expo-out line is all but home at about half its second
const GAP_MS = 140;

const marks = Array.from(document.querySelectorAll<HTMLElement>("mark.surlignage"));

if (reducedMotion()) {
  marks.forEach((m) => m.classList.add("is-drawn"));
} else {
  const byRoot = new Map<HTMLElement, HTMLElement[]>();
  for (const m of marks) {
    const root = m.closest<HTMLElement>("[data-reveal]");
    if (root) byRoot.set(root, [...(byRoot.get(root) ?? []), m]);
    else m.classList.add("is-drawn");
  }
  byRoot.forEach((ms, root) => {
    const run = () =>
      ms.forEach((m, k) => {
        const line = parseInt(m.closest<HTMLElement>(".ln-in")?.style.getPropertyValue("--l") || "0", 10);
        window.setTimeout(() => m.classList.add("is-drawn"), line * LINE_MS + LANDED_MS + k * GAP_MS);
      });
    if (root.classList.contains("is-in")) run();
    else root.addEventListener("reveal:in", run, { once: true });
  });
}

export {};
