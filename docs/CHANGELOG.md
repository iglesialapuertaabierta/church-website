# Changelog

## Unreleased (Sprint 11 ministry pages, 2026-09-21)
### Added
- 22 ministry detail pages via dynamic routes + `MinistryDetail.astro`; `slug` + `detail` i18n keys; `toggleHref` override on Header/PageShell; sitemap hreflang pairs (32 URLs); verify coverage
### Changed
- Ministry cards link to detail pages
### Notes
- Detail content (schedule, leader) is placeholder.
### Changed
- Ministries expanded from 3 to 11 placeholder ministries; compact row layout; 6 new icons
### Notes
- Serve form 999274 should mirror these options.
### Added
- 8 category pages + `PageShell.astro`; `pages` i18n keys (EN/ES); sitemap hreflang pairs; verify coverage
### Changed
- Header: localized internal nav with per-page toggle; external Give → internal Donate page
### Notes
- Pastor bio/photo, calendar events, donation page design are placeholders.
### Changed
- Site is now black/white only: buttons, accents, hovers, verse gradient, focus ring; brand orange reserved in `@theme` for later
### Added
- `src/components/PlanVisit.astro` + `visit` i18n keys (EN/ES); verify covers 3 visit strings per locale
### Notes
- Visit details (coffee, parking, check-in flow) are placeholders — confirm with church.
### Added
- `src/components/Ministries.astro` + `ministries` i18n keys (EN/ES); icons `music`, `baby`, `users` in `Icon.astro`
### Changed
- EN locale now pure English (service times, location, newBelievers, hero subtitle); unified phone format; corrected EN verse fallback text
- Footer headings `h4` → `h3`
- `scripts/verify.mjs`: exact h1 count, zero-h4, banned-emoji, and ministries assertions
### Notes
- Ministry names are placeholders — confirm with church before announcing.
### Added
- `src/components/Icon.astro`: 10 Lucide icons (ISC), allowlist component (`IconName` type exported)
### Changed
- Replaced all emojis with Lucide icons in ConnectCards, LocationSection, Footer, Hero, WelcomeGrid, BibleVerseSection
### Notes
- 16 inline SVGs/page, still zero client JS.

## Unreleased (Sprint 4, 2026-09-16)
### Added
- `npm run check` (`@astrojs/check`, `typescript` devDeps), `npm run verify` (`scripts/verify.mjs`), `.github/workflows/ci.yml`, `docs/MAINTENANCE.md`
### Fixed
- `BibleVerseSection.astro`: guard `entry?.body` (2 `astro check` errors → 0)
- `HomePage.astro`: remove unused `alternate` variable
### Notes
- Perf baseline: `dist/` 56.9 KB, zero client JS. No remote configured — CI activates on first push to GitHub.

## 72467dd — Add bilingual routes, verse collection, SEO and a11y polish (Sprints 1-3)
Documenting `git status` + `git diff` on `main` (`24f3756`):

### Changed
- `.npmrc`: `cache=/tmp/npm-cache` → `/tmp/npm-cache-dir`
- `package.json`: `astro ^7.1.0` → `^7.2.7`
- `src/global.css`: added `@theme` brand palette (`#f58712` etc.), `.btn-primary`, `.btn-outline`, smooth scroll, `fade-in-up`
- `src/i18n/en.json`: mission title/text reworded ("Mission" / "Proclaim Jesus…"), vision `text` → `items: ["Announce","Grow","Disciple","Serve"]`

### Added (untracked, not yet committed)
- `src/components/Header.astro`, `Footer.astro`, `BibleVerseSection.astro`, `MissionVision.astro`, `WelcomeGrid.astro`, `LocationSection.astro`, `ServiceCTA.astro`
- `src/components/Header.tsx` (React, unused)
- `src/lib/i18n.ts`

### Known gaps (from audit vs `Home - La Puerta Abierta...html`)
- `index.astro` still starter page, components unused → site renders "Hello Astro"
- `locale` undefined in all `.astro` components (no `Astro.props`)
- Recursive `<Header>`/`<Footer>` tags + `client:load` with no integration
- `i18n.ts` imports `../../i18n` (should be `../i18n`); `assert` syntax deprecated
- `astro.config.mjs` missing Tailwind plugin; `@/*` alias has no `tsconfig` paths entry
- `LocationSection.astro` imports missing `Logo.astro`
- EN/ES `vision` schema mismatch; typos: "Visitour", `chirst`, phone format drift
- Only 2 of 4 service times render; Tue/Wed missing
- Missing: YouTube/Facebook/Drive links, forms 999274 / 680663 / 597514 / 597506, real map/QR/photos, SEO meta

## 24f3756 — Add i18n translations (EN/ES) and Tailwind global CSS setup
## 3770dce — Initial Astro scaffold
