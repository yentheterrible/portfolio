# portfolio

My personal site, built with React, TypeScript, Vite and Tailwind.

[Visit the site](https://yentheterrible.vercel.app/)

[![Homepage](screenshots/yen-portfolio-home.jpg)](https://yentheterrible.vercel.app/)

## Running locally

From the workspace root on Linux x64 (the workspace currently excludes native packages for other platforms):

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm --filter @workspace/yen-portfolio run dev
```

The Vite server runs on port 5173 by default. The frontend lives in `artifacts/yen-portfolio/`.

```sh
pnpm --filter @workspace/yen-portfolio run typecheck
pnpm --filter @workspace/yen-portfolio run build
```

Build output: `artifacts/yen-portfolio/dist/public/`. GitHub Actions runs the frontend type check and build.

The API server, sandbox and database packages are inherited from the original Replit workspace. The commands above target the portfolio frontend. See [LICENSE.md](LICENSE.md) for usage terms.
