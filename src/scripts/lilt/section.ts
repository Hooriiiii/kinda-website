/**
 * Mini Lilt section (WEB-030), the small part loaded with the page:
 * - the scrubbed dither seams (skipped with reduced motion: the static ones stay);
 * - the LED surlignage on the title, drawn once in LED steps when it comes into view;
 * - the mockup itself, imported only when the section is about one viewport away.
 */
import { reducedMotion } from "../lib";
import { seams } from "./seam";

const root = document.querySelector<HTMLElement>("[data-lilt]");
if (root) {
  const calme = reducedMotion();
  if (!calme) seams(root);

  const title = root.querySelector<HTMLElement>("[data-lilt-mark]");
  if (title) {
    if (calme) root.classList.add("is-marked");
    else {
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        root.classList.add("is-marked");
        io.disconnect();
      }, { rootMargin: "0px 0px -20% 0px" });
      io.observe(title);
    }
  }

  const box = root.querySelector<HTMLElement>("[data-lilt-box]");
  if (box) {
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      import("./controleur").then((m) => m.monter(root)).catch(() => { /* the poster stays */ });
    }, { rootMargin: "100% 0px" });
    near.observe(box);
  }
}
