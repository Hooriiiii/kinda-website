// The sourced figure counts up from 0 to its value once, when it enters the
// viewport (1.2 s, ease-out). The final value is already in the HTML (SEO, no JS);
// skipped under reduced motion. fr-FR decimal comma.
import { reducedMotion } from "../lib";

const EASE = (p: number) => 1 - Math.pow(1 - p, 3);

document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
  const raw = el.dataset.count || "";
  const m = raw.match(/^(\D*?)(\d+(?:[\s\u00a0\u202f]\d{3})*(?:[.,]\d+)?)(.*)$/s);
  if (!m || reducedMotion() || !("IntersectionObserver" in window)) return;
  const [, before, num, after] = m;
  const target = parseFloat(num.replace(/\s/g, "").replace(",", "."));
  const decimals = (num.split(/[.,]/)[1] || "").length;
  if (!isFinite(target)) return;
  const fmt = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const render = (v: number) => (el.textContent = `${before}${fmt.format(v)}${after}`);

  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      el.setAttribute("aria-label", raw);
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1200);
        render(target * EASE(p));
        if (p < 1) requestAnimationFrame(tick);
        else {
          el.textContent = raw;
          el.removeAttribute("aria-label");
        }
      };
      requestAnimationFrame(tick);
    },
    { threshold: 0.6 }
  );
  io.observe(el);
});

export {};
