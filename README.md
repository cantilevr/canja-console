# canja-console

Console: the web app where Canja customers manage their whole operation, in React and Vite. What it does
is in `canja-backlog` (the Console document); this repo holds its code and its own docs, under `docs/`.

## Setup

- Node 26 and pnpm, as `package.json` names them.
- `@cantilevr/canja-tokens` comes from GitHub Packages: `.npmrc` names the registry, and a token with
  `read:packages` goes in your own `~/.npmrc` as `//npm.pkg.github.com/:_authToken=<token>`.
- `git config core.hooksPath .githooks` once, so format, lint, types and unit tests are checked before
  every commit and commitlint checks every commit message.
- `pnpm install`, then `pnpm exec playwright install chromium webkit`: Chromium for the tests of
  `src/ui/`, both for the end-to-end tests.
- For the end-to-end tests, Docker, and `docker login ghcr.io` once with the same token, to pull the API's
  image (see `docs/patterns/testing.md`).

| Script | Does |
|---|---|
| `pnpm dev` | Serves Console locally |
| `pnpm build` | Type checks and builds into `dist/` |
| `pnpm test` | Runs every Vitest test |
| `pnpm e2e:up`, `pnpm e2e:down` | Starts and stops the API and the services the end-to-end tests use |
| `pnpm e2e` | Runs the end-to-end tests against `dist/`, so `pnpm build` and `pnpm e2e:up` first |
| `pnpm lint`, `pnpm typecheck`, `pnpm format:check` | The checks; `pnpm format` formats |
