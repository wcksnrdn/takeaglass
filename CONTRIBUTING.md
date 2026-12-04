# Contributing

Thanks for helping make glass on the web feel real.

## Setup

Requirements: Node.js 22+ (see `.nvmrc`) and npm 11.

```bash
npm install
npm run dev        # builds the packages in watch mode and starts the site on http://localhost:3000
```

Use Chrome, Edge, Arc or Brave while developing: they are the only browsers that render the refraction.

## Scripts

| Command                 | What it does                                          |
| ----------------------- | ----------------------------------------------------- |
| `npm run dev`           | Site + packages in watch mode                         |
| `npm run build`         | Build everything                                      |
| `npm run test`          | Unit tests (Vitest)                                   |
| `npm run lint`          | ESLint                                                |
| `npm run typecheck`     | TypeScript                                            |
| `npm run format`        | Prettier                                              |
| `npm run lint:packages` | Validate what we publish (publint + arethetypeswrong) |
| `npm run check`         | Everything CI runs. Run it before opening a PR.       |
| `npm run changeset`     | Describe a change to a published package              |

Tasks run through [Turborepo](https://turborepo.com), so packages are built before anything that depends on them, and unchanged work is cached.

## Where things go

- **Physics, maps, browser detection** → `packages/core/src`. No React, no DOM access outside `encode.ts`. Pure functions get unit tests in `packages/core/test`.
- **Components and hooks** → `packages/react/src`. One component per file, hooks in `hooks/`. Server rendering must keep working: tests in `packages/react/test` render on the server.
- **The site** → `apps/web/src`. Each page section is a folder in `features/` with an `index.ts` exposing its section component; code shared between sections lives in `components/`. Tests sit next to the code (`*.test.ts`).

See [docs/architecture.md](./docs/architecture.md) for the reasoning behind the split.

## Pull requests

1. Branch from `main`.
2. Keep the change focused; open an issue first for larger work.
3. Add tests for behaviour changes. For visual changes, include before/after screenshots in Chromium and Safari.
4. If you touched `packages/*`, run `npm run changeset`.
5. `npm run check` must pass.

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org) (`feat:`, `fix:`, `docs:`, `chore:` …).

## Releasing (maintainers)

Merging to `main` with pending changesets opens a "Version Packages" PR. Merging that PR publishes to npm with provenance through [trusted publishing](https://docs.npmjs.com/trusted-publishers): each package trusts `.github/workflows/release.yml` in `wcksnrdn/takeaglass`, so no npm token is stored in the repository.

## Code of conduct

This project follows the [Code of Conduct](./CODE_OF_CONDUCT.md).
