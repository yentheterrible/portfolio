# Yen — Independent developer

[Visit the portfolio](https://yentheterrible.vercel.app/) · [Monolith](https://github.com/yentheterrible/monolith) · [SwiftCache](https://github.com/yentheterrible/swift-cache)

[![Yen’s portfolio, showing the mountain panorama and Monolith interface](screenshots/yen-portfolio-home.jpg)](https://yentheterrible.vercel.app/)

## Local development

Use Node 24 and pnpm 10. From the repository root, run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:5173. The app lives in `artifacts/yen-portfolio/`. Vite serves React and TypeScript with Tailwind CSS. Production builds render the page into static HTML and hydrate the interactive controls in the browser. Vercel serves `artifacts/yen-portfolio/dist/public/`, including a static 404 page. No API server, credentials or database are required.

## Verification

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm --filter @workspace/yen-portfolio exec playwright install --with-deps --only-shell chromium
pnpm --filter @workspace/yen-portfolio run test:browser
```

The Playwright suite starts the production preview on port 4173. It checks layout from 320 to 2560 pixels, navigation, keyboard focus, gallery controls, benchmark values, clipboard outcomes and axe accessibility rules. To use an installed Chromium, set `CHROMIUM_PATH` to its executable instead of installing the headless shell.

## Project content

- `src/data.ts` holds the gallery inventory, repositories, community roles and contact information.
- The gallery uses WebP versions of [Monolith’s offline renders](https://github.com/yentheterrible/monolith/tree/93a8090/docs/previews) and the [documentation mark](https://github.com/yentheterrible/monolith-docs/blob/e90115e/public/assets/mark.svg). The engineering notes reference [emulator measurements](https://github.com/yentheterrible/monolith/blob/93a8090/docs/benchmarks.md). Device performance remains unverified.
- `src/benchmarks.ts` records the actor and lock columns from [SwiftCache 0.2.0](https://github.com/yentheterrible/swift-cache/tree/0.2.0#verification-and-benchmarks). Times are median elapsed nanoseconds per operation. A missing result stays blank in the chart. Update the values and tests together when changing revisions.
- The mountain panorama is original generated artwork. Geist is self-hosted under the [SIL Open Font License](artifacts/yen-portfolio/public/geist-license.txt).

See [LICENSE.md](LICENSE.md) for portfolio usage terms.

## Separate health service

The Vercel project `portfolio-api-server` has its own build root in `artifacts/api-server/`. It serves `GET /api/healthz` independently of the static site. Run it with `PORT=8080 pnpm --filter @workspace/api-server dev`. It needs no database.
