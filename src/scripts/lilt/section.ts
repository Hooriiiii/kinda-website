/**
 * #lilt block (WEB-030, WEB-039), the small part loaded with the page:
 * - the scrubbed dither seams (skipped with reduced motion: the static ones stay);
 * - the LED screen itself, imported only when the block is about one viewport away (or when the
 *   pass button gets the focus first).
 */
import { reducedMotion } from "../lib";
import { seams } from "./seam";

const root = document.querySelector<HTMLElement>("[data-lilt]");
if (root) {
  if (!reducedMotion()) seams(root);
  let loaded = false;
  const load = () => {
    if (loaded) return;
    loaded = true;
    near.disconnect();
    import("./controleur").then((m) => m.monter(root)).catch(() => { /* the poster stays */ });
  };
  const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) load(); }, { rootMargin: "100% 0px" });
  near.observe(root);
  root.addEventListener("focusin", load, { once: true });
}
