// The sourced figure counts up from 0 to its value once (1.4 s, expo out, so the last
// digits tick slowly). It starts 120 ms after the statement's surlignage is drawn,
// so the heading is read first; without a mark, when the figure is 60 % visible.
// The final value is already in the HTML (SEO, no JS) and an invisible copy holds
// its width (Gallery.astro), so the count never shifts the layout. Skipped under
// reduced motion. fr-FR decimal comma. Screen readers only get the sr-only final value.
import { reducedMotion } from "../lib";

const EXPO = (p: number) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));
const DURATION = 1400;

document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
  const raw = el.dataset.count || "";
  const m = raw.match(/^(\D*?)(\d+(?:[\s  ]\d{3})*(?:[.,]\d+)?)(.*)$/s);
  if (!m || reducedMotion() || !("IntersectionObserver" in window)) return;
  const [, before, num, after] = m;
  const target = parseFloat(num.replace(/\s/g, "").replace(",", "."));
  const decimals = (num.split(/[.,]/)[1] || "").length;
  if (!isFinite(target)) return;
  const fmt = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const render = (v: number) => (el.textContent = `${before}${fmt.format(v)}${after}`);

  let started = false;
  const run = (delay: number) => {
    if (started) return;
    started = true;
    render(0);
    window.setTimeout(() => {
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / DURATION);
        render(target * EXPO(p));
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = raw;
      };
      requestAnimationFrame(tick);
    }, delay);
  };

  const section = el.closest("section");
  const mark = section?.querySelector<HTMLElement>("mark.surlignage");
  if (mark) {
    mark.addEventListener("surlignage:drawn", () => run(120), { once: true });
    // Until the heading has drawn, show 0 rather than the final value flashing first.
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      if (!started) render(0);
    });
    io.observe(el);
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        run(0);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
  }
});

export {};
