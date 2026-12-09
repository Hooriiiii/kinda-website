/**
 * WEB-046 motion, all GSAP (ScrollTrigger + SplitText), on Lenis' scroll (scripts/smooth-scroll.ts).
 * Few moves, each with one job:
 * - Hero intro, on load (one timeline): the badge drops in, the H1's lines rise out of their masks
 *   (expo out), « grandir » is underlined as its line lands, the buttons rise, the pâle logo is uncovered
 *   from below while the ticker wave (React Bits CurvedLoop) fades over it, the étoiles pop.
 *   Then, scrubbed: the logo sinks a little slower than the page.
 * - Titles ([data-reveal]): the same masked lines, once, when the title's top reaches 85 %.
 * - Blocks (.sf): fade and rise 32 px, batched, once (timeline content, figure, bento cells, FAQ rows).
 * - « Trois temps »: the timeline beam (Aceternity) fills the rail with the scroll.
 * The vision statement is the React Bits ScrollReveal island; the contact button is React Bits Magnet.
 * Reduced motion: nothing is split, hidden or moved (gsap.matchMedia), every mark is drawn, beam full.
 * Without JS nothing here runs and CSS hides nothing.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));
const draw = (root: Element | Document) => {
  if (root instanceof HTMLElement) root.dataset.drawn = "1"; // a later re-split (resize) redraws at once
  $("mark.surlignage", root).forEach((m) => m.classList.add("is-drawn"));
};

/** Masked lines of a title; `onSplit` rebuilds the tween when the lines reflow (resize, late font). */
const lines = (h: HTMLElement, tween: (lines: HTMLElement[]) => gsap.core.Animation) =>
  SplitText.create(h, {
    type: "lines",
    mask: "lines",
    linesClass: "ln",
    autoSplit: true,
    onSplit: (self) => {
      // deepSlice leaves an empty clone of a mark on the line before it; its bar would show as a sliver
      $("mark:empty", h).forEach((m) => m.remove());
      h.classList.add("is-split");
      if (h.dataset.drawn) draw(h);
      return tween(self.lines as HTMLElement[]);
    },
  });

const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: reduce)", () => {
  draw(document);
});

mm.add("(prefers-reduced-motion: no-preference)", () => {
  const start = () => {
    const hero = document.querySelector<HTMLElement>(".hero");
    const h1 = hero?.querySelector<HTMLElement>("[data-reveal='load']");
    if (hero && h1) {
      let played = false;
      lines(h1, (ls) => {
        if (played) return gsap.set(ls, { yPercent: 0 });
        played = true;
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from($(".hero-badge", hero), { y: -16, autoAlpha: 0, duration: 0.8, ease: "power3.out" }, 0)
          .from(ls, { yPercent: 110, duration: 1.2, stagger: 0.1 }, 0.1)
          .call(() => draw(h1), [], 0.85)
          .from($(".hero-actions > *", hero), { y: 24, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 }, 0.45)
          .from($(".hero-logo", hero), { clipPath: "inset(100% 0% 0% 0%)", yPercent: 18, duration: 1.5 }, 0.3)
          .from($(".hero-loop", hero), { autoAlpha: 0, y: 40, duration: 1.2, ease: "power3.out" }, 0.9)
          .from($(".star svg", hero), { scale: 0, duration: 0.5, ease: "back.out(2.2)", stagger: 0.06 }, 1.1);
        hero.classList.add("is-in"); // CSS kept the pieces hidden until the timeline owned them
        return tl;
      });
      gsap.to($(".hero-logo svg", hero), {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
      });
    }

    $("[data-reveal='']").forEach((h) =>
      lines(h, (ls) =>
        gsap.from(ls, {
          yPercent: 110,
          duration: 1,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: h, start: "top 85%", once: true },
          onStart: () => gsap.delayedCall(0.55, () => draw(h)),
        })
      )
    );

    const blocks = $(".sf");
    gsap.set(blocks, { autoAlpha: 0, y: 32 });
    ScrollTrigger.batch(blocks, {
      start: "top 90%",
      once: true,
      onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: "auto" }),
    });

    // Aceternity's beam: the prune line fills the rail from the first step to the last (CSS reads --beam).
    $("[data-timeline]").forEach((t) =>
      gsap.fromTo(
        t,
        { "--beam": 0 },
        { "--beam": 1, ease: "none", scrollTrigger: { trigger: t, start: "top 60%", end: "bottom 60%", scrub: 0.4 } }
      )
    );

    ScrollTrigger.refresh();
  };

  // Lines are measured in the brand font (preloaded); never wait more than 600 ms for it.
  let started = false;
  const go = () => {
    if (!started) {
      started = true;
      start();
    }
  };
  document.fonts?.ready.then(go);
  const t = window.setTimeout(go, 600);
  return () => window.clearTimeout(t);
});
