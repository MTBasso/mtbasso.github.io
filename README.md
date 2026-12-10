# mtbasso.github.io

My portfolio: <https://mtbasso.github.io/>. A small static site in English and Brazilian
Portuguese, with a case study for the two projects whose decisions are worth reading.

React 19, TypeScript (strict), Vite. No router library and no CSS framework: pages are hash
routes (`#/case/winexp`), which keeps it working on GitHub Pages without a 404 fallback.

```sh
npm install
npm run dev        # http://localhost:5173
npm test           # language detection, routes, EN/PT content parity
npm run typecheck
npm run build      # static site in dist/
```

Pushing to `master` runs the tests and the build, then deploys with GitHub Actions
(`.github/workflows/deploy.yml`).

## How it is organised

- `src/content.ts` holds all the copy for both languages. Nothing is hard-coded in the
  components, and a test fails if the two languages drift apart (a project or case study in one
  and not the other).
- The language comes from `navigator.languages` (any `pt-*` gives Portuguese, everything else
  gives English). The EN / PT switch in the header overrides it and is remembered.
- Each project's accent colour is sampled from its own screenshots, set per project in
  `content.ts` and applied through CSS variables.
- Fonts (Bricolage Grotesque, Geist, Geist Mono) are self-hosted through `@fontsource`, so the
  page makes no third-party requests.
- Screenshots live in `public/img/` as WebP, with their real dimensions in `content.ts` so the
  layout does not shift while they load.
