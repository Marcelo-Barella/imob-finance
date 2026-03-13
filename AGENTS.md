# AGENTS.md

## Cursor Cloud specific instructions

This is a frontend-only Nuxt 4 / Vue 3 application with no backend, database, or external service dependencies.

### Services

| Service | Command | Port | Notes |
|---|---|---|---|
| Nuxt Dev Server | `npm run dev` | 3000 | Hot-reloading; serves the entire app |

### Key commands

See `README.md` and `package.json` scripts for the full list. Summary:

- **Dev server:** `npm run dev`
- **Tests:** `npm run test:run` (single run) or `npm run test` (watch mode) -- uses Vitest with `@nuxt/test-utils` and `happy-dom`
- **Type check:** `npx vue-tsc --noEmit` (no dedicated lint script; there is no ESLint configured)
- **Build:** `npm run build`

### Caveats

- The `postinstall` script runs `nuxt prepare`, which generates `.nuxt/` with TypeScript config references. `vue-tsc --noEmit` will fail if `npm install` has not been run first.
- No ESLint or Prettier is configured; type checking via `vue-tsc` is the only static analysis available.
