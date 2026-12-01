# Agent guide

npm-workspaces monorepo driven by Turborepo. Read `CONTRIBUTING.md` for scripts and `docs/architecture.md` for how the glass works.

- `packages/core` — framework-agnostic physics. Keep it free of React; only `src/encode.ts` may touch the DOM.
- `packages/react` — components. Must stay server-render safe (see `test/ssr.test.tsx`).
- `apps/web` — the Next.js site. It has its own `AGENTS.md`: read it before writing Next.js code (this Next.js version differs from older training data; docs live in `node_modules/next/dist/docs/`).

Before finishing a change, run `npm run check`. Add a changeset (`npm run changeset`) when a published package changes.
