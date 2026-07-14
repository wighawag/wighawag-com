# wighawag.com

The catalog of Ronan Sandford's (wighawag) projects, games and tools. Every project resolves at `wighawag.com/<name>`.

A static SvelteKit site (adapter-static, relative paths, IPFS-safe) styled with the shadcn-svelte design system shared with [template-onchain-app](https://github.com/wighawag/template-onchain-app). The personal site at [ronan.eth.limo](https://ronan.eth.limo) can consume the same manifest to render its portfolio, so the two never drift.

## The model

There is one source of truth: `web/src/lib/data/projects.ts`. Each project declares a `kind` that decides how `wighawag.com/<id>` behaves:

- **`page`** — the hub IS the project's home. A description page is rendered at `/<id>`. Use for tools/libraries whose only home is a repo (e.g. `anonctl`, `hardhat-deploy`).
- **`redirect`** — the project has its own domain. `/<id>` is a short, on-brand redirect to `url` (e.g. `wighawag.com/fuzd` -> `fuzd.dev`, `wighawag.com/conquest` -> `conquest.game`).
- **`embed`** — the project's built static site is copied into `/<id>/` at build time. Works because those builds use relative asset paths. Declare the built folder with `buildPath` relative to the repo root (e.g. `../dorfl/website/build`).

Any deep 404 falls back to `404.html` (the SPA fallback), so a stray link still lands on the hub instead of a dead end.

## Adding a project

Add one entry to `web/src/lib/data/projects.ts`. That is the whole change for `page` and `redirect` projects.

For an `embed` project, also:

1. set `kind: 'embed'` and `buildPath` to its built `build/` folder (relative to this repo root), and
2. make sure that build exists before `pnpm build` runs. Locally that means a sibling checkout that has been built; in CI, add a clone+build step in `.github/workflows/build.yml` (see the dorfl step there).

## Develop

```sh
pnpm install
pnpm web:dev        # dev server
pnpm build          # vite build + embed post-step -> web/build/
pnpm serve          # serve the built site locally (ipfs emulator)
```

`pnpm build` runs `scripts/embed-projects.mjs` after the SvelteKit build to copy each embed project's site into `web/build/<id>/`. A missing embed build is a warning locally; set `EMBED_STRICT=1` (as CI does) to make it a hard failure.

## Deploy

Configured for Vercel (`vercel.json`): `outputDirectory: web/build`, `trailingSlash: true`. Plain DNS, not IPFS-pinned.
