// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Where the site is served. Nothing is hardcoded, so a fork deploys to its own address.
// Empty values count as unset (an unset GitHub Actions variable arrives as an empty string).
// - SITE_URL / BASE_PATH: in the deploy workflow these come from the repository's GitHub Pages
//   settings (custom domain included), or from repository variables that override them.
//   When SITE_URL is set without BASE_PATH, the site is served from the root of that address.
// - Otherwise, in GitHub Actions, GITHUB_REPOSITORY ("owner/repo") gives the GitHub Pages address:
//   https://<owner>.github.io/<repo>/, or https://<owner>.github.io/ for a <owner>.github.io repo.
// - Otherwise (local dev and builds) the site is served from http://localhost:4321/.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const pagesHost = owner ? `${owner.toLowerCase()}.github.io` : undefined;
const isUserSite = repo?.toLowerCase() === pagesHost;

const siteUrl = process.env.SITE_URL || undefined;
const site = siteUrl ?? (pagesHost ? `https://${pagesHost}` : 'http://localhost:4321');
const base = process.env.BASE_PATH || (siteUrl || !repo || isUserSite ? '/' : `/${repo}`);

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
