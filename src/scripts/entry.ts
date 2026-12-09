/**
 * Every behaviour on the site, in one place. Each module reads the markup
 * already on the page and enhances it; a module whose markup is not on the
 * current page does nothing. Loaded once from layouts/Base.astro as a module
 * (deferred, so it never blocks the first paint). No WebGL.
 */
import "./smooth-scroll";
import "./fx/topbar";
import "./reveal";
import "./fx/surlignage";
import "./fx/services";
import "./fx/faq";
import "./fx/ticker";
import "./fx/magnetic";
import "./fx/footer";
