# Benchmark of reference sites (WEB-001) - 2026-12-07

Author: web-researcher. Question: how does a site separate a product/plugin universe from a media/news universe under one brand (KINDA: Kinda Plugin, Kinda Mini, Kinda News, later label and events)?

Method and limits. All sites seen 2026-12-07 through WebFetch, which returns a text conversion summarised by a small model: **no screenshots, no visual judgement**. "Distinctive / templated" lines are therefore about structure and copy, not look. Visual verification is left to the browser role (list at the end). Source kind: S = live site text via WebFetch (credibility: medium-high for nav labels, low for design claims); A = Awwwards page (medium); D = dossier. Quotes are nav labels as returned.

## Group 1 - Plugin makers

### 1. FabFilter - https://www.fabfilter.com (seen 2026-12-07, S)
- Top nav: "Plug-ins", "Download", "Shop", "Learn", "Support", "My Account".
- Page types: product, learn (EQ, compression, reverb topics), support/forum, shop bundles, dated news, artist testimonial blocks, press/jobs.
- Separation: products under `/products` as cards grouped by category; news under `/news` as a dated feed ("Read full article"); artists only as testimonial + profile link. News is not in the top nav (footer, RSS).
- Distinctive: "UPDATE" banner, arrow glyphs on links, Learn as a first-class nav item. Templated: product card / news item / artist block, very predictable.

### 2. Arturia - https://www.arturia.com (S)
- Top nav: "Sounds", "store", "community", "support", "Free". Language switcher, cart.
- Page types: product (hardware, software instruments, effects), story pages, artist profiles, news/event posts, store, downloads.
- Separation: products grouped Hardware Synthesizers / Controllers / Audio Interfaces / Software Instruments / Software Effects; editorial (news, event, story, artist) is cards with category tag + date, under "community". Same domain, same header, different card type.
- Distinctive: "Free" as top-level item; community = editorial home. Templated: tag/date/headline cards, sale banner.

### 3. Baby Audio - https://babyaud.io (S)
- Top nav: "Products", "Freebies", "Trials", "Support", "About"; account, "Plugin Collection Plan", cart.
- Page types: product, all-products, freebies, trials, knowledge base, blog, grants, checkout.
- Separation: blog exists but only in the footer; the site is product-first, no news. Closest to the Kinda Mini model (free plugins as a nav item, dossier compares them).
- Distinctive: named-producer testimonials with credits, "human-made" claim, subscription plan next to products, Grants for Good. Templated: Webflow-style card grid (the page text hints at a Webflow CDN, unconfirmed).

### 4. Goodhertz - https://goodhertz.com (S)
- Top nav: "Plugins", "Collections", "About", "FAQ", "Downloads", "Buy"; Login / Create Account.
- Page types: product, category/collection (with counts, "Mastering 8"), blog posts, promo, FAQ, checkout.
- Separation: products at root-level slugs, content under `/tonal`, blog reached by a "Visit the Goodhertz blog" link, not in top nav.
- Distinctive: counts on categories, free plugins + 30-day trials message, YouTube carousel. Templated: same card for product, collection and news.

### 5. Native Instruments - https://www.native-instruments.com/en/ (S)
- Top nav: "Music production", "DJing", "Try 360", "Cyber Sale"; "Support", account, search, cart.
- Page types: collections, products, promo, blog articles (`/blogs/blog`), info pages, policies.
- Separation: nav is organised by user job (Music production / DJing), not by product line. Blog is only in the footer ("Learn more about", "Company"); press goes to an external area.
- Distinctive: two parallel audience tracks with their own dropdowns. Templated: tiles of image + heading + one line, Shopify-like URLs (`/collections`, `/products`).

### 6. Output - https://output.com (NOT opened: fetch returned only a one-line tagline, outputsounds.com returned HTTP 521)
Search snippet only: "Creative tools for musicians, by musicians." Nothing else reliable. Listed for the browser role.

### Not opened: Minimal Audio (https://www.minimal.audio, HTTP 403).

## Group 2 - Electro media

### 7. Mixmag - https://mixmag.net (S)
- Top nav: News, Video, Music, Features, Tech, Shop, More (The Lab LDN, Contact, Media pack...). "International Sites" dropdown of ~22 editions.
- Page types: section indexes, articles, video (Lab sessions, Cover Mix), recurring series ("The Mix", weekly new music), evergreen "Best of 2026 So Far", static pages.
- Separation: sections by label above each headline and by URL path (`/read/...-news`, `/feature/`). **Shop is on another domain** (mixmag.shop).
- Distinctive: format titles "[Artist] in The Mixmag Lab", numbered Mix series. Templated: thumbnail + label + H3 + standfirst.

### 8. Resident Advisor - https://ra.co (S + search)
- Top nav: Events, Music, Magazine, "2000-25", Search, My account. Sub-items: Events (Events, local city, Festivals); Music (Music, RA Podcast, Reviews, Mix of the day, Playlists); Magazine (Magazine, Features, Films, RA Exchange, News).
- Page types: event listings by city, news (filter by month and category), features, reviews, podcast, mixes, club/promoter pages.
- Separation: **three universes in the header**: Events (data), Music (audio), Magazine (editorial). Ticketing tools (Tickets, Resale, RA Scanner) pushed to the footer.
- Distinctive: city-based entry, a 25-year anniversary link in the nav. Templated: filterable news list.

### 9. Electro News - https://www.electro-news.eu (S)
- Top nav: "News", "Évènements", "Culture rave", "Interview", "Contact".
- Page types: homepage feed, "Articles populaires", "Culture Rave" block, newsletter.
- Separation: categories as labels + tags (Paris, Montagne); News is one category among four, the feed mixes them. No plugins or products. French direct competitor (dossier: 173,932 followers).
- Templated: label + title + byline "par ... dd/mm/yyyy" + "Charger plus d'articles". Slug/date inconsistencies noticed on a 2026 article (slug 2022).

### 10. Guettapen - https://www.guettapen.com (S)
- Top nav: Actus, Musique (House, Bass Music, Trance, Techno, Hardstyle...), Événements, Éditorial (Récaps, Interviews, Vidéos, Sélections, Dossiers, Production), Bons plans.
- Page types: category listings, dated articles, author pages, cart (`/panier/`), team page.
- Separation: homepage blocks by format: "À la une", "Toute l'actualité" (timestamped headlines), "Derniers articles", "Nos derniers bons plans" (promo codes, "-10% avec le code GUETTAPEN"), "Populaire". Deals are a nav item, which matches Camille's need for codes (dossier).
- Distinctive: wire-style timestamped list, genre taxonomy. Templated: category tag before every headline.

### 11. Tsugi - https://www.tsugi.fr (S, first 100k characters of the page read)
- Top nav: Radio (Programmes, Track ID, DJ sets, Podcasts, Appli), Articles (News, Sorties de la semaine, Interview, Reportage), Mixes, Vidéos, A propos, Shop (Abonnement, Magazine, Anciens numéros, Goodies), Contact, "Gagnez vos places".
- Page types: hub with hero slideshow, article lists, radio episodes (`/episode/`, `/programme/`), video, partner events block, genre pages.
- Separation: **Shop is a secondary menu to external storefronts**; radio is its own section; partner events are labelled as partner content. Recurring titled formats ("Tsugi Radio :", "Top :").
- Weak points: genre labels do not match their URLs ("Pop" links to `/genre/indie/`), stray dev-subdomain link in Shop.

### Not available: Trax (www.trax-magazine.com does not resolve; dossier says the title closed in June 2023).

## Group 3 - Brands with both media and products

### 12. Ableton - https://www.ableton.com/en/ (S)
- Top nav: Live, Push, Move, Note, Link (products); Shop, Packs, Help; "More"; "Try Live 12 for free"; Log in.
- Page types: product, blog listing by category (All posts, Artists, News, Downloads, Tutorials, Videos, **Loop**), video series ("One Thing"), events, education, press.
- Separation: **products on the top bar; editorial under "More" and the blog**, filtered by category. Loop is one category among others (the page text says nothing more about what Loop is; I did not open it).
- Distinctive: product names as nav, video series with its own thumbnails, "Made in Berlin" footer line. Templated: thumbnail + label + bold headline cards.

### 13. Splice - https://splice.com (S)
- Top nav: Home, Sounds, INSTRUMENT, Create, Rent-to-Own Plugins, Blog, Pricing.
- Page types: product (sounds, packs, plugins, apps), blog hub, newsfeed, free drops, label pages `/sounds/labels/`, pricing `/plans`, community spotlight under About.
- Separation: **Blog is a top nav item next to products** (instructional tone, "How to Make Music"). Artists and labels exist only as attribution inside packs, no standalone artist profile found.
- Distinctive: trust badges ("100% royalty free", "Yours forever", "Cancel anytime"), metadata in file names. Templated: pack card pattern.

### 14. Teenage Engineering - https://teenage.engineering (S, page was a seasonal Advent landing page)
- Top nav (lowercase): product, instruments, audio, designs, store, checkout, deals, newsletter, instagram, now, guides, support, search. Secondary bar: product, checkout, store, latest, search, downloads, guides, contact.
- Page types: advent calendar landing (25 numbered "doors", countdown), products, news ("now" = "latest"), guides, downloads.
- Separation: news is one word ("now"), same header as the shop. No blog or community section visible, only an Instagram link.
- Distinctive: all-lowercase labels, a game-like homepage (doors). Templated: little; the seasonal page is built from numbered modules. Limit: one seasonal page, the permanent homepage was not seen.

(Arturia, Native Instruments and Output are also relevant to this group; see above.)

## Group 4 - Studio, label, artist, award-winning

### 15. Ninja Tune - https://ninjatune.net (S)
- Top nav: SALE!, Artists, Releases, Shop, Events; search, login, register, cart.
- Page types: release grids (LISTEN / BUY), release pages, alphabetical artist index, events, shop with Music/Merch tabs, sister-label links (Big Dada, Counter, Brainfeeder).
- Separation: artists, releases, shop, events each a top-level section; **no news section in the nav**. Persistent playlist panel. Awwwards Site of the Day for a 2017 edition (dated 2017-12-27 per search, A).
- Templated: shop-style grid; distinctive: the player stays on every page.

### 16. Open State - https://openstatemusic.com (S; listed in the Awwwards music category, no award shown, by übernatural)
- One-page artist site, nav anchors: "HOME_", "THE ARTIST_", "Science_", "Albums_", "Shows_", plus "JOIN THE FREQUENCY_", "SOUND ON_/OFF_".
- Separation: no separate universes: concept, science (PDF), albums (Spotify links), shows, news as embedded Instagram posts.
- Distinctive: underscore suffix on every label as a typographic signature, "Headphones Recommended", a research-style positioning. Templated: little.

### 17. Mutek Festival - https://www.awwwards.com/sites/mutek-festival (A, Awwwards page only; the festival site itself not opened)
- Awwwards Site of the Day 2020-09-24 (score 7.43; Dev Award 7.1), by Akufen. Described as "A new Mutek platform for each city that hosts the international electronic music festival." Palette black/white/gold #ECD06F; tags Animation, Transitions, GSAP, Three.js. Weak point listed: accessibility 6.33.
- Relevance: a city-by-city platform under one brand.

### 18. Groove Motive Recs - https://www.awwwards.com/sites/groove-motive-recs (A, listing only; site itself not opened)
- Electronic label site nominated on Awwwards 2025-08-07 (not a win). Tags Music & Sound, Animation, Interaction Design, 3D; GSAP, Three.js, Vite. Highlights: loading screen, header, record-player animation; sections Listening Room, About, Events.
- Relevance: an electronic label with a listening room instead of a news feed. Visual claims unverified.

Other music picks seen in the Awwwards music category (names only, not opened): Daddy Yankee (Site of the Day 2026-12-01), Monet 100 (Site of the Day 2026-12-06, not music-related for us), Because Recollection (2015, Because Music's 10 years), Fake Music (2016, Paris label), Luaka Bop, Outhere Music (2022).

## Patterns (each cites 3+ sites)

1. **Products own the top nav; editorial is demoted or on a separate level.** FabFilter (news in footer/RSS), Baby Audio (blog in footer only), Goodhertz (blog under `/tonal`, linked from sections), Native Instruments (blog in footer), Ableton (products on the bar, editorial under "More"). Consequence for KINDA: the default for a plugin brand is to bury media. If KINDA wants Kinda News to be a first-class universe it must go against this default.
2. **Content is distinguished by label and URL path, same header, same domain.** Mixmag (section label + `/read/` vs `/feature/`), Arturia (News/Event/Story tag + date), Electro News, Guettapen (category tag before every headline), Tsugi (`/episode/`, `/category/`), Splice (`/blog/`), Goodhertz (`/tonal`).
3. **Commerce is pushed out of the editorial header (separate domain, secondary menu, or footer).** Mixmag (mixmag.shop), Tsugi (Shop as secondary menu to external stores), RA (ticketing in footer), Ninja Tune (Shop beside Releases, no news), Native Instruments (press outside).
4. **Free/low-friction entry is its own nav item.** Arturia ("Free"), Baby Audio ("Freebies", "Trials"), Goodhertz (free plugins category, trials), Ableton ("Try Live 12 for free"), Native Instruments ("Try 360"). Matches the Kinda Mini role.
5. **Navigation by user job rather than by product line.** Native Instruments (Music production / DJing), Ableton (product names but Help/Packs/Shop), RA (Events / Music / Magazine), Guettapen (Actus / Musique / Événements / Éditorial / Bons plans), Tsugi (Radio / Articles / Mixes / Vidéos).
6. **Events are a top-level universe for electro media.** RA (Events first in the nav, by city), Guettapen (Événements + Bons plans), Electro News (Évènements), Tsugi (Sorties et événements, partner block), Ninja Tune (Events), Mutek and Groove Motive (events section). KINDA's later events fit here.
7. **Deals / promo codes are editorial content in French electro media.** Guettapen ("Bons plans", code GUETTAPEN), Tsugi ("Gagnez vos places"), Electro News (newsletter), Arturia/Baby Audio (promo banners on product sites). Same banner pattern on every plugin site: Arturia (Cyber Week), Baby Audio (Black Friday), Goodhertz (anniversary sale), Native Instruments (Cyber Sale), Ableton (Live 13 upgrade offer), Splice (50% promo).
8. **Recurring named formats give editorial a face.** Mixmag ("The Mix", Lab sessions), Tsugi (radio residencies, "Les sorties de la semaine"), RA (Mix of the day, Podcast), Ableton ("One Thing" series). Opportunity for Kinda News beyond a feed.
9. **Templated card is the default everywhere.** FabFilter, Arturia, Baby Audio, Goodhertz, Native Instruments, Ableton, Mixmag, Electro News, Tsugi, Splice: thumbnail, label, headline, standfirst, same grid for products and articles. This is the look KINDA must avoid.

## Outliers worth stealing

- **Teenage Engineering: news as one word ("now") and a seasonal advent-door homepage.** Same header as the shop, a playful module instead of a feed (S, one seasonal page only).
- **Open State: one typographic tic applied to every label ("Albums_", "Science_") and a sound toggle.** Identity from one rule, not from components.
- **Ninja Tune: persistent playlist panel on every page.** Music stays audible across both worlds.
- **RA: three header universes (Events / Music / Magazine) with ticketing demoted to the footer.** Shows how to keep three audiences in one bar.
- **Guettapen: "Toute l'actualité" as a timestamped wire list beside long cards.** Fits the Kinda News robot rhythm.
- **Baby Audio: free plugins as a nav item and named-producer testimonials with credits.** Social proof for Léo.
- **Mutek: one platform per city under one brand (Awwwards 2020).** Useful for events and for the Brittany bonus (dossier), if verified.
- **Arturia: "community" as the home of stories and artists, apart from "store" and "Sounds".** A direct model for a "Kinda News" label beside "Kinda Plugin".

## What this says about the open question

Evidence for separating universes under one brand: (a) shared header with a product group and a media group (Arturia, RA, Tsugi), (b) different card types and URL prefixes (Mixmag, FabFilter, Goodhertz), (c) commerce kept out of the editorial bar (Mixmag, Tsugi, RA). No site seen runs a separate visual identity per universe; none was found with two sub-brands, so any strong split would be a new move (unverified, only 18 sites).

## Could not load or not verified (for the browser role)
- Output (output.com), Minimal Audio (HTTP 403), Trax (domain gone), Groove Motive and Mutek sites themselves (Awwwards pages only), Ableton Loop and Native Instruments blog pages (not opened), Teenage Engineering permanent homepage (seasonal page only), Tsugi last 62k characters, Awwwards Site of the Day for Ninja Tune (from search snippet).
- All visual, motion, mobile and performance claims: not assessed (text-only tool).
- Not covered: SEO (keywords, volumes), per-subgenre audience (only French mainstream media seen; no techno/bass/ambient/hardcore-specific sites), Kinda Plugin competitors Dada Life, Kilohearts, Cableguys (named in the dossier, not opened).
