# Astro Static Site

This project is meant to run inside the included dev container.

## Open in the container

1. Open the folder in VS Code.
2. Run **Dev Containers: Reopen in Container**.
3. Bootstrap the pinned package manager and install with the repo policy.

## Hardened install flow

This container already has pnpm 11.1.0 installed. Verify the version before installing:

```bash
pnpm --version
```

If you are outside the dev container and need to bootstrap pnpm yourself, use Corepack:

```bash
corepack enable
corepack prepare pnpm@11.1.0 --activate
pnpm --version
```

Install with the committed pnpm lockfile:

```bash
pnpm install
```

The workspace policy blocks unreviewed dependency build scripts by default. If install stops with an ignored-build error, review and approve only the expected packages:

```bash
pnpm approve-builds
pnpm install
```

Accidental npm installs are blocked. A deliberate one-time bypass remains available:

```bash
ALLOW_NPM_INSTALL=1 npm install
```

## Run the site

```bash
pnpm dev -- --host
```

Astro will listen on port 4321, which the dev container forwards automatically.

## Build the site

```bash
pnpm build
```
