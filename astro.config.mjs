import { defineConfig } from 'astro/config';

const repository = process.env.GITHUB_REPOSITORY;
const [owner, repo] = repository ? repository.split('/') : [];
const isUserOrOrgPages = owner && repo && repo === `${owner}.github.io`;
const base = repository && !isUserOrOrgPages ? `/${repo}` : undefined;
const site = owner ? `https://${owner}.github.io` : undefined;

export default defineConfig({
  site,
  base,
  server: {
    host: true,
    port: 4321,
  },
});