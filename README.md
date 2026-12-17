# Move 38

*Everyone talks about the move the machine made. This is about what the human does next.*

A blog and living project about how we respond once AI has surprised us: not one action,
but the way we work, learn and live from then on. Built with [Astro](https://astro.build)
and published on GitHub Pages.

## Run it locally

Needs Node 22.23 or newer.

```sh
npm install
npm run dev      # http://localhost:4321/move38/
npm run build    # static site in dist/
npm run check    # type-check .astro and .ts files
```

## Write a post

Add a Markdown file to `src/content/posts/`. The file name becomes the URL
(`the-fifteen-minute-pause.md` → `/posts/the-fifteen-minute-pause/`).

```md
---
title: 'Stoics on AI, part 1: what is up to you'
description: 'One sentence shown in lists, RSS and link previews.'
date: 2027-01-07
type: Reflection        # Story | Research | Experiment | Reflection | Reader contribution | Expert perspective
series: Stoics on AI    # optional
draft: true             # drafts are not built; remove when ready
social:                 # optional: where the post is discussed
  - name: LinkedIn
    url: https://www.linkedin.com/posts/...
---

Your post here.

<div class="try">

**Try this.** The practical step for the week.

</div>
```

Revising a published post? Add `updated: YYYY-MM-DD`. The full history stays in Git.

## Social links

Fill in the handles in `src/config.ts`. Empty entries stay hidden.

## Deploy

Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.
One-time setup: in the repository, go to **Settings → Pages → Build and deployment** and set
**Source** to **GitHub Actions**. On GitHub Free, Pages requires a public repository.

The address is derived from the repository the workflow runs in, so it needs no configuration:
the site is served at `https://<owner>.github.io/<repo>/` (or `https://<owner>.github.io/` for a
repository named `<owner>.github.io`). Local builds use `http://localhost:4321/`.

### Custom domain

1. Point the domain's DNS at GitHub Pages ([GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)).
2. In **Settings → Pages → Custom domain**, enter the domain and save. Don't commit a
   `public/CNAME` file: with GitHub Actions deploys it is ignored, and the setting is what counts.
   HTTPS is handled by GitHub: once the DNS check passes, it requests a free certificate (from
   Let's Encrypt) and renews it for you. That can take up to 24 hours; when it's ready, tick
   **Enforce HTTPS** on the same page.
3. In **Settings → Secrets and variables → Actions → Variables**, add two repository variables:
   - `SITE_URL`: the full address, e.g. `https://example.com`
   - `BASE_PATH`: `/`
4. Re-run the deploy workflow (or push to `main`).

If the variables are unset or empty, the build falls back to the GitHub Pages address above.
Variables and the Pages domain aren't copied to forks, so a fork deploys to its own
`github.io` address until its owner sets their own.

## License

Code: [MIT](LICENSE). Writing: [CC BY 4.0](LICENSE-CONTENT.md).
