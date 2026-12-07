// The KINDA signature: each `mark.surlignage` bar draws once (scaleX 0 -> 1, 0.6 s),
// after its words are revealed:
// - hero (load reveal): when the last word's animation ends;
// - ScrollWords headings: when the mark's last word reaches the reveal end line (52 % vh, see reveal.ts);
// - other text: at 0.6 intersection.
// CSS holds the bar at scaleX(0) under html.js until `.is-drawn`; under reduced motion it is drawn from the start. Switcher names are driven by services.ts.
import { onScrollFrame, reducedMotion } from "../lib";

const marks = Array.from(document.querySelectorAll<HTMLElement>("mark.surlignage")).filter(
  (m) => !m.closest(".branches-names")
);

if (!reducedMotion() && marks.length) {
  const draw = (m: HTMLElement) => m.classList.add("is-drawn");
  const scrollMarks: HTMLElement[] = [];
  const plainMarks: HTMLElement[] = [];

  for (const m of marks) {
    const loadWords = m.querySelectorAll<HTMLElement>(".sw-load");
    if (loadWords.length) {
      // The heading's last word ends the reveal; draw then (with a fallback if animations are off).
      const all = m.closest("h1, h2, h3, p")?.querySelectorAll<HTMLElement>(".sw-load") ?? loadWords;
      const lastWord = all[all.length - 1];
      let done = false;
      const go = () => {
        if (done) return;
        done = true;
        draw(m);
      };
      lastWord.addEventListener("animationend", go, { once: true });
      window.setTimeout(go, 2500);
    } else if (m.querySelector(".sw")) scrollMarks.push(m);
    else plainMarks.push(m);
  }

  if (scrollMarks.length) {
    const pending = new Set(scrollMarks);
    onScrollFrame(() => {
      if (!pending.size) return;
      const line = (window.innerHeight || 1) * 0.52;
      for (const m of pending) {
        const words = m.querySelectorAll<HTMLElement>(".sw");
        const last = words[words.length - 1];
        if (last.getBoundingClientRect().top <= line) {
          draw(m);
          pending.delete(m);
        }
      }
    });
  }

  if (plainMarks.length) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          draw(e.target as HTMLElement);
          io.unobserve(e.target);
        }),
      { threshold: 0.6 }
    );
    plainMarks.forEach((m) => io.observe(m));
  }
}

export {};
