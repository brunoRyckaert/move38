// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Where the site is served. Nothing is hardcoded, so a fork deploys to its own address:
// - SITE_URL / BASE_PATH win when set (e.g. a custom domain: SITE_URL=https://example.com, BASE_PATH=/).
// - In GitHub Actions, GITHUB_REPOSITORY ("owner/repo") gives the GitHub Pages address:
//   https://<owner>.github.io/<repo>/, or https://<owner>.github.io/ for a <owner>.github.io repo.
// - Otherwise (local dev and builds) the site is served from http://localhost:4321/.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const pagesHost = owner ? `${owner.toLowerCase()}.github.io` : undefined;
const isUserSite = repo?.toLowerCase() === pagesHost;

const site =
  process.env.SITE_URL ?? (pagesHost ? `https://${pagesHost}` : 'http://localhost:4321');
const base = process.env.BASE_PATH ?? (repo && !isUserSite ? `/${repo}` : '/');

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
