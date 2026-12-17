// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project sites live at https://<user>.github.io/<repo>/.
// Override with SITE_URL / BASE_PATH (e.g. when a custom domain is added: BASE_PATH=/).
const site = process.env.SITE_URL ?? 'https://brunoryckaert.github.io';
const base = process.env.BASE_PATH ?? '/move38';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
