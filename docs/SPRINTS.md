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

## Branch / milestone check 2026-09-16
- `main`: commits `24f3756` (i18n + Tailwind), `3770dce` (scaffold). HEAD.
- `Edge`, `Stable`, `Testing`: identical, behind `main` — missing `src/i18n/*.json` (74 lines each) and `src/global.css` theme. Do not deploy from them until rebased.
- Working tree (uncommitted): `.npmrc` cache path tweak, `astro ^7.1.0 → ^7.2.7`, `src/global.css` theme, `src/i18n/en.json` mission/vision reword, new untracked `src/components/` (7 files), `src/lib/`.
- No tags, no CI, no deploy config found.
