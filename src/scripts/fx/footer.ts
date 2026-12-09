// Behaviour for Footer.astro: the logo's letters rise from 40 % of their height to rest, scrubbed to
// the scroll while the footer enters (0 when its top meets the viewport's bottom, 1 at the end of the
// page), each letter 0.05 behind the previous one. Without JS or with reduced motion they stay at rest.
import { onScrollFrame, reducedMotion } from "../lib";

const footer = document.querySelector<HTMLElement>(".footer");
const letters = Array.from(document.querySelectorAll<SVGGElement>(".footer-logo [data-letter]"));
if (footer && letters.length && !reducedMotion()) {
  const STAGGER = 0.05;
  const span = 1 + STAGGER * (letters.length - 1);
  let last = -1;
  onScrollFrame(() => {
    const top = footer.getBoundingClientRect().top;
    const vh = window.innerHeight;
    // how far the footer has come in, 0..1 (the page ends with it, so 1 = its last pixel in view)
    const p = Math.min(1, Math.max(0, (vh - top) / Math.min(footer.offsetHeight, vh)));
    if (p === last) return;
    last = p;
    letters.forEach((g, k) => {
      const q = Math.min(1, Math.max(0, p * span - k * STAGGER));
      g.style.transform = q < 1 ? `translateY(${((1 - q) * 40).toFixed(2)}%)` : "";
    });
  });
}
