# AGENTS.md — La Puerta Abierta Centro Cristiano Website

Bilingual (Spanish-default + English) static church site. Astro 7 + Tailwind v4.
Zero client-side JS by design — no framework components, no runtimes.

## Commands

```
astro dev --background   # start dev server (background mode)
astro dev stop           # stop it (`status`, `logs` also available)
npm run check            # astro check — must be 0 errors before commit
npm run build            # static build → dist/ (11 pages)
npm run verify           # scripts/verify.mjs — content assertions on dist/
npm run preview          # serve dist/ locally (default :4321)
```

Full gate before committing or opening a PR: `npm run check && npm run build && npm run verify`
(CI runs `npm ci` → same three steps.)

## Architecture

- Routes: `/` (ES) + `/en` (EN) via shared `HomePage.astro`; category pages
  (`/ministerios`, `/donacion`, `/nosotros`, `/calendario` + `/en/…` mirrors)
  via shared `PageShell.astro` (head/SEO/canonical, skip link, Header/Footer).
  Never use `?lang=` for language switching — it doesn't work on static hosting.
- Header takes `page: SitePage` so the language toggle points at the same page
  in the other locale (`/` ↔ `/en`, `/nosotros` ↔ `/en/about`, …).
- Copy: `src/i18n/es.json` + `src/i18n/en.json`. Both files must keep the same
  schema (notably `vision: { title, text, items[] }`). Accessed via
  `getTranslations(locale)` from `src/lib/i18n.ts`.
- Monthly verse: `src/content/bible-verses/YYYY-MM-{es,en}.md`, loaded by
  `BibleVerseSection.astro` with JSON fallback. See `docs/MAINTENANCE.md`.
- Icons: `src/components/Icon.astro` (Lucide, ISC). Allowlist only —
  `<Icon name="map-pin" size={20} class="..." />`. To add one, copy inner SVG
  from official `lucide-static` and extend `ICONS`. Never render arbitrary input.
- Every `.astro` component takes `locale` via `Astro.props` (`interface Props`
  + `const { locale } = Astro.props as Props`). No recursive tags
  (`<Header>` inside `Header.astro`), no `client:load` (no integration installed).

## Gotchas (learned the hard way)

- Content collections: use `src/content.config.ts` with the Content Layer
  `glob` loader. Legacy `src/content/config.ts` + `type: 'content'` fail on Astro 7.
- JSON imports: `import en from '../i18n/en.json' with { type: 'json' }`
  (`assert` is deprecated; path is `../i18n`, not `../../i18n`).
- `@/*` alias requires the `paths` entry in `tsconfig.json`.
- `astro.config.mjs` must register the `@tailwindcss/vite` plugin or brand
  colors won't generate.
- External links (Giving/Groups/Check-In, all Church Center forms, YouTube,
  Facebook, Drive) always get `target="_blank" rel="noopener noreferrer"`.
- `'` renders as `&#39;` in output — `scripts/verify.mjs` checks use the escaped form.

## Placeholders (do NOT swap without asking)

- Worship photo (`WelcomeGrid`), map embed (`LocationSection`), QR (`Footer`).
- Ministry names, visit details, pastor bio/photo, calendar events, donation copy.
- Production domain `iglesialapuertaabierta.com` in `PageShell.astro`,
  `HomePage.astro`, `public/robots.txt`, `public/sitemap.xml` — swap at deploy.

## Branches & commits

- Flow: `Testing` → `Stable` → `main` (production). Keep them fast-forwarded.
- Commit concise messages in repo style, e.g. `Add bilingual routes, verse collection, SEO and a11y polish (Sprints 1-3)`.
- Never commit secrets or env-only tweaks (e.g. `.npmrc` cache paths).
- `dist/`, `.astro/`, `node_modules/`, `.DS_Store` are gitignored — keep it that way.

## Working with subagents (scope boundaries)

Split work by workstream — one workstream per agent — to avoid merge conflicts:

| Workstream | Owns | Don't touch |
|---|---|---|
| Content/i18n | `src/i18n/*.json`, `src/content/` | component markup |
| Components | `src/components/*.astro` | `astro.config.mjs`, `tsconfig.json` |
| Config/infra | configs, `scripts/`, `.github/`, `package.json` | copy strings (request via i18n keys) |
| Docs | `docs/`, `AGENTS.md`, `CLAUDE.md` | code behavior |

Shared files (`Header.astro`, `HomePage.astro`, `PageShell.astro`) are coordination
points — only one agent edits them at a time; others request changes in chat.
Every agent's pre-flight: read `AGENTS.md` + `docs/README.md` + tail of
`docs/SPRINTS.md`. Done criteria is always the full gate
(`check` + `build` + `verify`).

## Docs index

- `docs/ROADMAP.md` — milestones M1–M3 + status
- `docs/SPRINTS.md` — what each sprint did + branch checks
- `docs/CHANGELOG.md` — per-sprint changes (add an entry per change)
- `docs/MAINTENANCE.md` — commands, CI, branch protections, monthly tasks, perf baseline

## Astro reference

Full documentation: https://docs.astro.build — most relevant:

- [Routing](https://docs.astro.build/en/guides/routing/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Content collections / Content Layer](https://docs.astro.build/en/guides/content-collections/)
- [Styling / Tailwind](https://docs.astro.build/en/guides/styling/)
- [Internationalization](https://docs.astro.build/en/guides/internationalization/)
