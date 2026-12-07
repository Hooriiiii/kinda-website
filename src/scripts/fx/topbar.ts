// Behaviour for Topbar.astro.
import { Spring, reducedMotion } from "../lib";

// Always shown while #top (the hero) is on screen; past it, hides on scroll-down
// and reveals on scroll-up (spring 520/42/0.7, y 0 -> -120px, opacity 1 -> 0).
// While the phone menu is open it stays shown.
const header = document.querySelector<HTMLElement>("[data-topbar]");
if (header) {
  const btn = header.querySelector<HTMLButtonElement>("[data-menu-btn]")!;
  const nav = header.querySelector<HTMLElement>("[data-mobile-nav]")!;
  const phone = window.matchMedia("(max-width: 809px)");
  const spring = new Spring(0, 520, 42, 0.7);
  let open = false;
  let lastY = window.scrollY || 0;
  let suppress = 0;
  let raf = 0;
  let last = 0;

  const render = () => {
    const p = spring.x;
    header.style.transform = p ? `translate3d(0, ${(-120 * p).toFixed(2)}px, 0)` : "";
    header.style.opacity = p ? String(1 - p) : "";
  };
  const tick = (t: number) => {
    const dt = last ? (t - last) / 1000 : 1 / 60;
    last = t;
    spring.step(dt);
    render();
    if (spring.settled) {
      raf = 0;
      last = 0;
    } else raf = requestAnimationFrame(tick);
  };
  const setHidden = (h: number) => {
    if (spring.target === h) return;
    if (reducedMotion()) {
      spring.jump(h);
      render();
      return;
    }
    spring.set(h);
    if (!raf) raf = requestAnimationFrame(tick);
  };

  // Phone menu: the button's visible words are its accessible name (« Ouvrir le menu » / « Fermer le menu »).
  const setOpen = (o: boolean) => {
    open = o;
    nav.classList.toggle("is-open", o);
    nav.querySelectorAll("a").forEach((a) => a.setAttribute("tabindex", o ? "0" : "-1"));
    btn.setAttribute("aria-expanded", String(o));
    btn.textContent = (o ? btn.dataset.close : btn.dataset.open) || "";
    if (o) setHidden(0);
    suppress = Date.now() + 700;
  };
  btn.addEventListener("click", () => setOpen(!open));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && open) {
      setOpen(false);
      btn.focus();
    }
  });
  phone.addEventListener("change", () => {
    if (!phone.matches && open) setOpen(false);
  });

  const onScroll = () => {
    const cur = window.scrollY || 0;
    if (Date.now() < suppress || open) {
      lastY = cur;
      setHidden(0);
      return;
    }
    const hero = document.getElementById("top");
    const heroBottom = hero ? hero.getBoundingClientRect().bottom + cur : window.innerHeight * 5;
    const down = cur > lastY + 2;
    const up = cur < lastY - 2;
    if (cur < heroBottom - 40) setHidden(0);
    else if (down) setHidden(1);
    else if (up) setHidden(0);
    lastY = cur;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  // Current section: prune + 2 px underline on its nav link, driven by IntersectionObserver.
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-topbar] [data-anchor]"));
  const ids = Array.from(new Set(links.map((a) => a.dataset.anchor!).filter(Boolean)));
  const sections = ids.map((id) => document.getElementById(id)).filter((s): s is HTMLElement => !!s);
  if (sections.length && "IntersectionObserver" in window) {
    const visible = new Map<string, boolean>();
    const mark = () => {
      const current = ids.find((id) => visible.get(id));
      links.forEach((a) => {
        const on = a.dataset.anchor === current;
        a.classList.toggle("is-current", on);
        if (on) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        mark();
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
  }
}
