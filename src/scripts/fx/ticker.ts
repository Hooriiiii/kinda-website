// Behaviour for Ticker.astro: the band runs left at a steady pace (half the track, two copies, in
// 48 s); scrolling speeds it up with the scroll's velocity (the boost eases toward |velocity| x 0.08
// per frame, capped) and turns it with the scroll's direction. Paused off-screen. Reduced motion (no
// Lenis): the band stands still.
const track = document.querySelector<HTMLElement>(".ticker-track");
const lenis = window.__lenis;
if (track && lenis) {
  const LOOP_S = 48;
  const MAX_BOOST = 6; // at most 7x the resting pace
  let x = 0;
  let dir = -1; // -1: leftwards (scrolling down), 1: rightwards (scrolling up)
  let boost = 0;
  let raf = 0;
  let last = 0;
  lenis.on("scroll", () => {
    if (lenis.direction) dir = -lenis.direction;
  });
  const frame = (t: number) => {
    const dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
    last = t;
    const half = track.scrollWidth / 2;
    boost += (Math.min(Math.abs(lenis.velocity) * 0.25, MAX_BOOST) - boost) * 0.08;
    x += dir * (half / LOOP_S) * (1 + boost) * dt;
    x = ((x % half) - half) % half; // keep x in (-half, 0]
    track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
    raf = requestAnimationFrame(frame);
  };
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf);
    last = 0;
    if (e.isIntersecting) raf = requestAnimationFrame(frame);
  }).observe(track);
}

export {};
