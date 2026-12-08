import { reducedMotion } from "./lib";

/**
 * One-shot, time-based reveals (design/audit-2026-12-08/ines.md, finding 1).
 * A ScrollWords heading ([data-reveal]) or a ScrollFade block (.sf) gets `.is-in`
 * once, when it crosses 92 % of the viewport height; CSS runs the transition
 * (global.css « Reveals »). Never scrubbed, never reversed, so nothing parks
 * half-revealed when the reader stops. Anything already above the viewport
 * (reload mid-page, anchor jump) is revealed at once. A `reveal:in` event lets
 * the surlignage chain after the words.
 */
const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], .sf"));

const show = (el: HTMLElement) => {
  if (el.classList.contains("is-in")) return;
  el.classList.add("is-in");
  el.dispatchEvent(new CustomEvent("reveal:in"));
};

if (items.length) {
  if (reducedMotion() || !("IntersectionObserver" in window)) items.forEach(show);
  else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
            show(e.target as HTMLElement);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );
    items.forEach((el) => io.observe(el));
    // A long programmatic jump can carry an element from below to above the
    // viewport between two observer checks; settle those once scrolling stops.
    let t = 0;
    window.addEventListener(
      "scroll",
      () => {
        clearTimeout(t);
        t = window.setTimeout(() => {
          const vh = window.innerHeight;
          for (const el of items) {
            if (el.classList.contains("is-in")) continue;
            if (el.getBoundingClientRect().top < vh * 0.92) {
              show(el);
              io.unobserve(el);
            }
          }
        }, 160);
      },
      { passive: true }
    );
  }
}
