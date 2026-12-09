import { reducedMotion } from "./lib";

/**
 * One-shot, time-based reveals (WEB-041; CSS in global.css « Reveals »). Never scrubbed, never
 * reversed, so nothing parks half-revealed when the reader stops.
 * - Titles ([data-reveal], ScrollWords): split into lines once the fonts are in; each line goes in
 *   its own mask (.ln > .ln-in, --l = its index), the words stay in reading order, the text stays one
 *   heading. Re-split when the title's width changes or a font swaps. `.is-in` when the title's top
 *   reaches 88 % of the viewport; [data-reveal="load"] (the hero) at once, and its section gets
 *   `.is-in` too: the hero's intro timeline. A `reveal:in` event lets the surlignage follow its line.
 * - Blocks (.sf): `.is-in` when they reach 90 %; the ones entering together are a batch, 0.08 s apart (--b).
 * Anything already above the viewport (reload mid-page, anchor jump) is revealed at once.
 * Reduced motion: nothing is split or hidden (CSS shows all).
 */
const titles = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
const blocks = Array.from(document.querySelectorAll<HTMLElement>(".sf"));

const show = (el: HTMLElement) => {
  if (el.classList.contains("is-in")) return;
  el.classList.add("is-in");
  if (el.dataset.reveal === "load") el.closest("section")?.classList.add("is-in");
  el.dispatchEvent(new CustomEvent("reveal:in"));
};

/** Group the title's top-level nodes (words, marks, spaces) into lines, one mask per line. */
const split = (h: HTMLElement) => {
  // undo a previous split: the nodes go back in order
  h.querySelectorAll(":scope > .ln").forEach((ln) => ln.replaceWith(...Array.from(ln.firstElementChild!.childNodes)));
  const half = parseFloat(getComputedStyle(h).lineHeight) / 2 || 20;
  const lines: Node[][] = [];
  let mid = -Infinity;
  for (const node of Array.from(h.childNodes)) {
    if (node instanceof Element) {
      const r = node.getBoundingClientRect();
      const m = r.top + r.height / 2;
      if (m > mid + half) {
        lines.push([]);
        mid = m;
      }
    }
    if (!lines.length) lines.push([]);
    lines[lines.length - 1].push(node);
  }
  lines.forEach((nodes, l) => {
    const ln = document.createElement("span");
    const inner = document.createElement("span");
    ln.className = "ln";
    inner.className = "ln-in";
    inner.style.setProperty("--l", String(l));
    h.insertBefore(ln, nodes[0]);
    inner.append(...nodes);
    ln.append(inner);
  });
  h.classList.add("is-split");
};

if (reducedMotion() || !("IntersectionObserver" in window)) {
  [...titles, ...blocks].forEach(show);
} else {
  const watch = (els: HTMLElement[], bottom: string, batch: boolean) => {
    const io = new IntersectionObserver(
      (entries) => {
        let b = 0;
        for (const e of entries) {
          if (!e.isIntersecting && e.boundingClientRect.bottom >= 0) continue;
          const el = e.target as HTMLElement;
          if (batch && e.isIntersecting) el.style.setProperty("--b", String(b++));
          show(el);
          io.unobserve(el);
        }
      },
      { rootMargin: `0px 0px -${bottom} 0px`, threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return io;
  };

  const widths = new Map<HTMLElement, number>();
  const splitAll = () => titles.forEach((h) => { split(h); widths.set(h, h.clientWidth); });
  const start = () => {
    splitAll();
    titles.filter((h) => h.dataset.reveal === "load").forEach((h) => requestAnimationFrame(() => requestAnimationFrame(() => show(h))));
    const tio = watch(titles.filter((h) => h.dataset.reveal !== "load"), "12%", false);
    const bio = watch(blocks, "10%", true);
    // a long programmatic jump can carry an element from below to above the viewport between two
    // observer checks; settle those once scrolling stops
    let t = 0;
    window.addEventListener(
      "scroll",
      () => {
        clearTimeout(t);
        t = window.setTimeout(() => {
          const vh = window.innerHeight;
          for (const el of [...titles, ...blocks]) {
            if (!el.classList.contains("is-in") && el.getBoundingClientRect().top < vh * 0.88) {
              show(el);
              tio.unobserve(el);
              bio.unobserve(el);
            }
          }
        }, 160);
      },
      { passive: true }
    );
    // re-split when a title's width changes (the lines move) or a late font swaps in
    const ro = new ResizeObserver(() => {
      for (const h of titles) if (h.clientWidth !== widths.get(h)) { split(h); widths.set(h, h.clientWidth); }
    });
    titles.forEach((h) => ro.observe(h));
    document.fonts?.addEventListener("loadingdone", splitAll);
  };
  // the lines are measured in the brand font (preloaded); never wait more than 600 ms for it
  let started = false;
  const go = () => { if (!started) { started = true; start(); } };
  document.fonts?.ready.then(go);
  window.setTimeout(go, 600);
}
