import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reducedMotion } from "./lib";

// Lenis smooth scrolling (lerp 0.1), exposed on window for programmatic scrolls (ticker, scrollToY).
// WEB-045: one rAF for the whole page: GSAP's ticker drives Lenis, and every Lenis scroll updates
// ScrollTrigger, so scrubbed tweens follow the smoothed scroll, not the raw wheel.
// Same-page anchor links glide (1.1 s, expo out); Lenis honours scroll-margin-top.
// Reduced motion: no Lenis (native jumps).
gsap.registerPlugin(ScrollTrigger);
if (!reducedMotion()) {
  const lenis = new Lenis({
    lerp: 0.1,
    anchors: { duration: 1.1, easing: (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)) },
  });
  window.__lenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
