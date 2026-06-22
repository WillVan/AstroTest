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
pnpm install --frozen-lockfile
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

## GitHub Pages deployment

This repo is set up for GitHub Pages project-site deployment.

1. Push the repository to GitHub.
2. In the repository settings, open **Pages** and set the source to **GitHub Actions**.
3. Push to `main` to trigger the deployment workflow.

The Astro config derives the correct `base` path from `GITHUB_REPOSITORY` during the GitHub Actions build, so a repository such as `username/my-site` deploys under `https://username.github.io/my-site/`.

If you later move this site to a user site repository such as `username.github.io`, the config will stop applying a project `base` automatically.
