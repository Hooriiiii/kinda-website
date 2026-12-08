import Lenis from "lenis";
import { reducedMotion } from "./lib";

// lenis smooth scrolling (lerp 0.1), exposed on window for programmatic scrolls.
// Same-page anchor links glide too (1.1 s, expo out) instead of jumping; Lenis
// honours each section's scroll-margin-top (the bar height, global.css).
// Skipped entirely when the visitor prefers reduced motion (native jumps).
if (!reducedMotion()) {
  const lenis = new Lenis({
    lerp: 0.1,
    anchors: { duration: 1.1, easing: (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)) },
  });
  window.__lenis = lenis;
  const loop = (t: number) => {
    lenis.raf(t);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
