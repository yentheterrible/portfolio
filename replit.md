# Portfolio – Replit workspace

The personal site is in `artifacts/yen-portfolio/`. See [README.md](README.md) for local setup and build commands.

- Run `pnpm --filter @workspace/yen-portfolio run dev` for the frontend.
- The frontend defaults to port 5173.
- Run `pnpm run typecheck` for workspace-wide checks.

## Shared scaffold

The workspace includes an Express API server, a UI sandbox, OpenAPI client packages, and PostgreSQL/Drizzle utilities inherited from the Replit template. They are separate from the frontend instructions above.

- `pnpm --filter @workspace/api-server run dev` starts the API server on port 5000.
- `pnpm --filter @workspace/api-spec run codegen` regenerates client types from the API spec.
- `pnpm --filter @workspace/db run push` updates the development DB schema. Database commands need `DATABASE_URL`.

Do not commit database credentials.
