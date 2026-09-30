# Sprints

## Sprint 1 — Make it build & render (M1) — DONE 2026-09-16
Scope: no new content, only fix blockers.
1. `src/lib/i18n.ts`: fix JSON import path, replace `assert` with `with` — DONE
2. `astro.config.mjs`: add Tailwind Vite plugin (+ installed `@tailwindcss/vite`) — DONE
3. `tsconfig.json`: add `@/*` → `src/*` alias — DONE
4. All `.astro` components: add `Astro.props` locale typing, lowercase HTML tags, remove `client:load` — DONE
5. Unify `vision` schema in `en.json` / `es.json` (both now have `text` + `items[]`), fix typos ("Visitour", `chirst`, duplicate title) — DONE
6. Rewrite `src/pages/index.astro` to compose all sections with `?lang=` handling — DONE
7. Verify: `npm run build` passes, Spanish default renders all sections + all 4 forms + YouTube — DONE
8. Removed duplicate `src/components/Header.tsx` (React, unused, `class`/`onclick` bugs)
- Known limitation: static `dist/index.html` is pre-rendered Spanish; `?lang=en` links exist but need Sprint 2 `/en` route or SSR to actually swap text. EN dictionary is ready.

## Sprint 2 — Content parity + true bilingual routes (M2) — DONE 2026-09-16
- `/` = Spanish, `/en` = English via shared `HomePage.astro`; header toggle links `/` ↔ `/en` (no more `?lang=`, works on static hosting) — DONE
- `src/content.config.ts` (Content Layer `glob` loader — legacy `src/content/config.ts` + `type:'content'` fail on Astro 7) + `2026-09-es/en.md`; `BibleVerseSection` loads from collection with JSON fallback, verified in both outputs — DONE
- New `Hero.astro`: Facebook banner link + Drive resources link + Sunday time/address strip — DONE
- New `ConnectCards.astro`: 4-card grid (YouTube 680663? no — YouTube streams / Recibí 680663 / Primera Vez 597514 / Prayer 597506) matching old 3-card + prayer button — DONE
- `LocationSection` slimmed to location-only (cards moved to ConnectCards) — DONE
- `en/es.json`: added `hero` + `connect` keys, fixed ES prayer label — DONE
- Verify: `npm run build` → 2 pages (`/index.html` 14.5KB, `/en/index.html` 14.6KB), all 10 link checks pass on both — DONE

## Sprint 3 — Polish & deploy-ready (M3) — DONE 2026-09-16 (placeholders kept per request)
- SEO: per-locale title/description, canonical, `hreflang` es/en, OG + Twitter meta, `theme-color`, `public/robots.txt` + `public/sitemap.xml` (domain placeholder `iglesialapuertaabierta.com` — swap at deploy), bilingual `404.astro` — DONE
- A11y: skip link + `#main-content`, `aria-label` on primary nav, `aria-labelledby` on mission section, `h1→h2→h3` hierarchy (1 h1/page verified), `:focus-visible` outline in `global.css`, aria-labels on social links, footer copyright + address strip — DONE
- Media: photo/map/QR stay as labeled placeholders (Sprint 3 future swap, no code change needed) — DEFERRED per request
- Verify: `npm run build` → 3 pages (`/`, `/en`, `/404`), canonical/OG/hreflang/skip-link/copyright all present on both locales — DONE

## Sprint 4 — Maintenance & cleanup — DONE 2026-09-16
- `npm run check` (`@astrojs/check` + `typescript` devDeps): fixed 2 errors (`entry.body` possibly undefined in `BibleVerseSection.astro`, unused `alternate` in `HomePage.astro`) → 0 errors — DONE
- `npm run verify` (`scripts/verify.mjs`): asserts both locales contain all 9 Church Center links, SEO tags, per-locale verse refs, 404, robots/sitemap — passing — DONE
- CI: `.github/workflows/ci.yml` (`npm ci` → `check` → `build` → `verify`); no remote configured yet, activates on push to GitHub — DONE
- Perf audit: `dist/` 56.9 KB total, zero client JS, 1 shared CSS (22.4 KB), no images — baseline recorded in `docs/MAINTENANCE.md` — DONE
- Cleanup: no `DS_Store`/`dist`/`.astro`/`node_modules` tracked (all gitignored); `.npmrc` env tweak kept out of commits — DONE
- Docs: new `docs/MAINTENANCE.md` (commands, branch protections, monthly verse rotation, deploy checklist) — DONE

## Sprint 6 — Final hardening + Ministries section — DONE 2026-09-16
- New `Ministries.astro` (Worship/Alabanza, Kids/Niños, Youth/Jóvenes + join CTA → serve form 999274), i18n-driven, wired between MissionVision and ConnectCards; 3 new Lucide icons (`music`, `baby`, `users`); ministry names are placeholders — confirm with church (TODO in code) — DONE
- Hardening: EN locale now pure English (was mixed "Sunday / Domingo" mashups; unified phone format); fixed EN verse fallback (was misattributed paraphrase); all 20 external links audited for `target/rel`; footer `h4` → `h3` (clean h1–h3 hierarchy) — DONE
- `verify.mjs` extended: exact h1 count, zero h4, 8 banned emojis per page, 5 ministries strings per locale — passing — DONE

## Sprint 7 — Plan Your Visit — DONE 2026-09-21
- New `PlanVisit.astro`: 3 numbered first-timer steps (Sunday service / find us / kids) with Lucide icons + CTA → First Time form 597514, wired between WelcomeGrid and MissionVision; `visit` i18n keys EN/ES (visit details are placeholders — TODO in code) — DONE
- `verify.mjs`: 3 visit strings per locale (note: `'` renders as `&#39;` — check uses escaped form) — passing — DONE

## Sprint 9 — Category pages (ministries/donate/about/calendar) — DONE 2026-09-21
- 8 new pages, placeholders throughout: ES `/ministerios` `/donacion` `/nosotros` `/calendario` + EN `/en/ministries` `/en/donate` `/en/about` `/en/calendar`; shared `PageShell.astro` (head/SEO/canonical + skip link); pastor bio + photo and calendar events are samples (TODOs in code) — DONE
- Header rewrite: localized internal nav (`SitePage` route table, per-page language toggle), external Give replaced by internal Donate page (funnels to Church Center giving), desktop Signups moved to mobile-only to fit — DONE
- `verify.mjs` covers all 8 pages (h1 + key strings); sitemap expanded to 10 URLs with hreflang pairs — DONE

## Sprint 10 — Full ministries list (11 placeholders) — DONE 2026-09-21
- Expanded to Ujier/Multimedia/Alabanza/Infantil/Mantenimiento/Jardinería/Misiones/Grupos Vida/Oración/Eventos/Otro (+EN mirrors); 6 new Lucide icons (`video`, `wrench`, `leaf`, `globe`, `calendar`, `plus`) — 19 total; section redesigned to compact icon rows (11 cards need density) — DONE
- List mirrors the serve-interest options — Church Center form 999274 should offer the same choices; names/descs are placeholders, confirm with church — DONE
- Verify ministries strings updated; full gate green (30 icons/page) — DONE

## Sprint 11 — Ministry detail pages (22) — DONE 2026-09-21
- Dynamic routes `ministerios/[slug]` + `en/ministries/[slug]` via `getStaticPaths` (slugs stored per locale in i18n, paired by index); shared `MinistryDetail.astro` (hero, about, schedule/leader placeholders, join + back CTAs) — DONE
- Ministry cards are now links to detail pages; Header/PageShell accept `toggleHref` override so detail toggle jumps to the same ministry in the other language — DONE
- `verify.mjs` covers all 22 pages (h1, name, mirror-toggle) + card links; sitemap at 32 URLs; 153 checks passing, 33 pages total — DONE

## Sprint 8 — Monochrome theme (black/white) — DONE 2026-09-21
- Removed all orange: accents → black on light surfaces, white on dark (header/footer/hero/404); buttons → black/white; verse gradient → neutral gray; focus ring → black + white halo (reads on both) — DONE
- Brand tokens (`#f58712` etc.) kept reserved in `global.css` `@theme` for the future theme — DONE
- Verify: 0 errors, build + verify passing, no orange outside theme tokens — DONE
- Follow-up: removed black accent borders from all cards (service times, visit steps, mission/vision, ministries, connect cards, map aside) — shadows carry the definition — DONE

## Sprint 5 — Lucide icon set — DONE 2026-09-16
- Selected Lucide (ISC, https://lucide.dev) — has church-domain icons (`cross`, `heart-handshake`), matches outline aesthetic
- New `src/components/Icon.astro`: 10 verified icons (`map-pin`, `phone`, `clock`, `youtube`, `facebook`, `cross`, `hand`, `heart-handshake`, `book-open`, `file-text`), path data copied verbatim from official `lucide-static`, allowlist-only + `aria-hidden`, zero client JS — DONE
- Replaced all 8 emojis: ConnectCards (4 card icons) · Location (address/phone/map-pin placeholder) · Footer (phone) · Hero (FB/resources buttons) · WelcomeGrid (service-time clocks) · BibleVerse (`book-open` eyebrow) — DONE
- Verify: 16 inline SVGs/page, 0 emojis, 0 `<script>`, `check` 0 errors, `verify` passing — DONE

## Branch / milestone check 2026-09-16
- `main`: `72467dd` (Sprints 1-3) on top of `24f3756` + `3770dce`.
- `Edge`, `Stable`, `Testing`: fast-forwarded to `main` after Sprint 3.
- Uncommitted: Sprints 4–6 + guidelines — to be committed to `Stable`.
