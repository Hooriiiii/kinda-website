/**
 * Every behaviour on the site, in one place. Each module reads the markup
 * already on the page and enhances it; a module whose markup is not on the
 * current page does nothing. Loaded once from layouts/Base.astro as a module
 * (deferred, so it never blocks the first paint). No WebGL.
 * WEB-045: motion is GSAP (motion/scroll.ts) on Lenis; the React Bits islands load on their own.
 */
import "./smooth-scroll";
import "./fx/topbar";
import "../motion/scroll";
import "./fx/faq";
import "./fx/footer";
