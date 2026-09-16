# Roadmap — La Puerta Abierta Centro Cristiano Website

Source of truth for milestones. Status checked 2026-09-16.

## M1 — Foundation: bilingual static homepage that builds ✅ DONE Sprint 1 (2026-09-16)
Goal: `npm run build` passes with all sections rendering (Spanish default, EN ready).

- [x] Astro scaffold + Tailwind v4 theme (`src/global.css`)
- [x] EN/ES dictionaries (`src/i18n/en.json`, `src/i18n/es.json`)
- [x] Fix `src/lib/i18n.ts` import path (`../i18n`, not `../../i18n`)
- [x] Fix `astro.config.mjs` Tailwind Vite plugin + `@/*` alias
- [x] Fix all components: `Astro.props` locale, no recursive `<Header>`/`<Footer>` tags
- [x] Unify `vision` schema (EN `items[]` vs ES `text` → both have both)
- [x] Wire `src/pages/index.astro` to all sections
- Next (Sprint 2): true `/en` route so EN toggle works on static hosting
- Acceptance: `npm run build` passes ✅ + Spanish homepage verified in `dist/index.html`

## M2 — Content parity with Church Center ✅ DONE Sprint 2 (2026-09-16)
Goal: nothing from the old Church Center home is lost.

- [x] Hero / Facebook banner link (+ Drive resources)
- [x] Bible verse of the month (from `src/content/bible-verses/`, Content Layer loader)
- [x] Service times grid (all 4: Sun / Mon-Fri / Tue / Wed)
- [x] Mission / Vision cards
- [x] Serve CTA → form 999274
- [x] Location + directions (280 N Mirage Ave, Lindsay CA)
- [x] YouTube / Recibí a Jesús (680663) / Primera Vez (597514) / Prayer (597506) cards
- [x] Footer contact + legal links
- [x] True `/` (ES) + `/en` routes — toggle works on static hosting
- Acceptance: checklist against saved `Home - La Puerta Abierta...html` — all 10 link checks pass on both pages ✅

## M3 — Polish, media & deploy ✅ DONE Sprint 3 (2026-09-16, placeholders kept)
- [x] SEO meta / OG tags, canonical + hreflang, robots + sitemap, bilingual 404, Spanish default
- [x] Mobile nav + accessibility pass (skip link, focus styles, landmarks, heading order)
- [x] Footer copyright + contact strip
- [ ] Media swap when ready: worship photo (`WelcomeGrid`), map embed (`LocationSection`), QR code (`Footer`) — placeholders are labeled, no refactor needed
- [ ] Decide deploy target + replace `iglesialapuertaabierta.com` placeholder in `HomePage.astro`, `robots.txt`, `sitemap.xml`
- [ ] Branch strategy: `Testing` → `Stable` → `main` (Edge/Stable/Testing currently behind main — see SPRINTS.md)

Out of scope: Giving/Groups/Check-In stay on Church Center (external links).
