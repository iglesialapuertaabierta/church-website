# Maintenance

## Commands
| Command | Purpose |
|---|---|
| `npm run check` | `astro check` — TypeScript + Astro validation (0 errors required) |
| `npm run build` | Static build to `dist/` (3 pages: `/`, `/en`, `/404`) |
| `npm run verify` | `scripts/verify.mjs` — asserts both locales contain all Church Center links, SEO tags, verse refs, 404, robots/sitemap |
| `npm run preview` | Serve `dist/` locally before deploy |

CI (`.github/workflows/ci.yml`) runs `npm ci` → `check` → `build` → `verify` on pushes to all branches and PRs to `main`/`Stable`. No remote is configured yet — push the repo to GitHub to activate it.

## Branch strategy
- `main` — production. All branches currently aligned (Sprint 3 rebase).
- `Testing` → `Stable` → `main` promotion flow.
- Recommended protections once on GitHub (cannot be set locally):
  - `main`, `Stable`: require PR + passing CI, no direct pushes.
  - `Testing`, `Edge`: CI must pass; free push for experiments.

## Icons (Lucide, ISC — https://lucide.dev)
- All icons live in `src/components/Icon.astro` as an allowlist: `<Icon name="map-pin" size={20} class="..." />`.
- To add one: copy the inner elements from the official `lucide-static` `.svg` (e.g. `https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/<name>.svg`), add to `ICONS`, export via `IconName` if needed elsewhere. Never render arbitrary input through it.

## Monthly rolling tasks1. Add next month's verse: copy `src/content/bible-verses/2026-09-{es,en}.md` → new month, update `month` frontmatter, point `BibleVerseSection.astro` at the new slug (or promote to latest-entry lookup).
2. Run `npm run check && npm run build && npm run verify` before any deploy.
3. At deploy: replace `iglesialapuertaabierta.com` in `src/components/HomePage.astro`, `public/robots.txt`, `public/sitemap.xml`.

## Performance baseline (2026-09-16, Sprint 4 audit)
- `dist/` total: **56.9 KB** — `index.html` 16.4 KB, `en/index.html` 16.4 KB, shared CSS 22.4 KB, `404.html` 0.9 KB + favicons/robots/sitemap.
- **Zero client-side JS** (no `<script>` bundles; mobile menu is `<details>`/`<summary>`).
- System font stack, no webfonts; no images yet (emoji/CSS placeholders).
- Watch when adding media: prefer `.webp`/AVIF, add `width`/`height` + `loading="lazy"`, keep each page under ~200 KB.
