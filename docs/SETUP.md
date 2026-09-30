# SETUP — run the church site locally

All commands run from `church-website/minimal/`.

## 1. Prerequisites

- Node.js 22.12 or newer — check with `node -v`
- Any modern browser

## 2. First-time setup

```sh
npm install
```

## 3. Test the production site (what visitors see)

```sh
npm run build      # builds dist/ — must finish with "Complete!"
npm run preview    # serves it at http://localhost:4321
```

Open **http://localhost:4321** (Spanish) and **http://localhost:4321/en**
(English). Category pages: `/ministerios`, `/donacion`, `/nosotros`,
`/calendario` (+ `/en/…` mirrors).

## 4. Run the automated checks

```sh
npm run check      # type safety — want "0 errors"
npm run verify     # content assertions — want "All verification checks passed."
```

Full gate before committing: `npm run check && npm run build && npm run verify`

## 5. Develop live (optional)

```sh
astro dev --background   # dev server with hot reload
astro dev stop           # stop it (`status` / `logs` also available)
```

## 6. Stop the preview server

```sh
pkill -f "astro preview"
```

## Troubleshooting

- **Port busy?** Another server is running — run step 6 first, or use another
  port: `npm run preview -- --port 4322`.
- **Page looks stale?** Hard-refresh: `Cmd+Shift+R` (Mac) / `Ctrl+Shift+R`
  (Windows). `preview` serves `dist/`, so rebuild after changing `src/`.
- **Build fails?** Clean reinstall: `rm -rf node_modules package-lock.json && npm install`.
