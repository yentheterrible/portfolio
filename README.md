# portfolio

My personal site, built with React, TypeScript, Vite and Tailwind.

[Visit the site](https://yentheterrible.vercel.app/)

[![Homepage](screenshots/yen-portfolio-home.jpg)](https://yentheterrible.vercel.app/)

## Running locally

From the workspace root:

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

Build output: `artifacts/yen-portfolio/dist/public/`.

The other workspaces are part of the original project scaffold. See [LICENSE.md](LICENSE.md) for usage terms.
