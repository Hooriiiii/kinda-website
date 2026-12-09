// Magnetic CTAs (every .btn) on fine pointers: the button follows the pointer by 0.18 x dx and
// 0.28 x dy from its centre, eased by the CSS translate transition (--dur-follow, power3 out),
// and goes back to rest on leave. Touch and reduced motion: nothing.
import { reducedMotion } from "../lib";

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reducedMotion()) {
  document.querySelectorAll<HTMLElement>(".btn").forEach((btn) => {
    let box: DOMRect | null = null;
    btn.addEventListener("pointerenter", () => { box = btn.getBoundingClientRect(); });
    btn.addEventListener("pointermove", (e) => {
      box ??= btn.getBoundingClientRect();
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height / 2);
      btn.style.translate = `${(dx * 0.18).toFixed(1)}px ${(dy * 0.28).toFixed(1)}px`;
    });
    btn.addEventListener("pointerleave", () => {
      box = null;
      btn.style.translate = "";
    });
  });
}

export {};
