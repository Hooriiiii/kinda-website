// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "static",
  site: process.env.SITE_URL || "https://kinda.example",
  // GitHub Pages serves the site under /<repo>/ (.github/workflows/pages.yml); scripts/pages-base.mjs
  // then prefixes the public/ paths written as "/..." in the copy.
  base: process.env.BASE_PATH || "/",
  // Styles go into the page itself, so the first paint does not wait for a stylesheet request.
  build: { inlineStylesheets: "always" },
  // sitemap-index.xml for search engines; the 404 page is left out.
  // react: the React Bits islands (WEB-046), hydrated only when visible.
  integrations: [sitemap({ filter: (page) => !/\/404\/?$/.test(page) }), react()],
  // WEB-046: Tailwind v4 for the block layouts, utilities only (no preflight), theme = KINDA tokens (styles/blocks.css)
  vite: { plugins: [tailwindcss()] },
});
