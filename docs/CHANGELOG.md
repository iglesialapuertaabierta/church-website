# Changelog

## Unreleased (working tree, 2026-09-16)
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
