# yen / Portfolio

Personal developer portfolio and project showcase. Built with React, TypeScript, Vite and Tailwind CSS.

[![Portfolio homepage](screenshots/yen-portfolio-home.jpg)](https://github.com/yentheterrible)

## Development

Use Node.js and pnpm from the workspace root.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm --filter @workspace/yen-portfolio run dev
```

The frontend defaults to port 5173. Run its type check and production build:

```sh
pnpm --filter @workspace/yen-portfolio run typecheck
pnpm --filter @workspace/yen-portfolio run build
```

The frontend build writes to `artifacts/yen-portfolio/dist/public/`.

## Structure

| Path | Purpose |
| :--- | :--- |
| `artifacts/yen-portfolio/` | Portfolio frontend, page content and styling. |
| `artifacts/api-server/` | API workspace. |
| `artifacts/mockup-sandbox/` | UI prototyping workspace. |
| `lib/` | Shared workspace packages. |
| `screenshots/` | Portfolio previews. |

## License

See [LICENSE.md](LICENSE.md) for the project's copyright and usage terms.

The source is publicly visible; that does not grant redistribution or modification rights.
