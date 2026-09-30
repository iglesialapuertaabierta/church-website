# CLAUDE.md — La Puerta Abierta Centro Cristiano Website

Bilingual (ES default + EN) static church site. Astro 7 + Tailwind v4. Zero client-side JS.

## Quick reference

```
astro dev --background   # dev server (stop/status/logs to manage)
npm run check            # 0 errors required before commit
npm run build            # → dist/ (11 pages)
npm run verify           # dist content assertions
```

Full gate: `npm run check && npm run build && npm run verify`

## Rules that matter most

1. Routes are `/` (ES) and `/en` (EN) plus category mirrors (`/nosotros` ↔ `/en/about`, …) — never `?lang=`.
2. Keep `es.json` / `en.json` schemas identical; components take `locale` from `Astro.props`.
3. Icons only via `src/components/Icon.astro` allowlist (Lucide, ISC).
4. Content collections need `src/content.config.ts` + `glob` loader (legacy config fails on Astro 7).
5. External links: `target="_blank" rel="noopener noreferrer"`.
6. Placeholders (media, ministry names, pastor bio, calendar, donation copy, domain) — don't swap without asking.
7. Branches: `Testing` → `Stable` → `main`. Never commit secrets or `.npmrc` env tweaks.

Full guidelines, gotchas, and docs index live in `AGENTS.md`. Sprint history in `docs/SPRINTS.md`, upkeep in `docs/MAINTENANCE.md`.
