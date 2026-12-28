# Move 38

*Everyone talks about the move the machine made. This is about what the human does next.*

A blog and living project about how we respond once AI has surprised us: not one action,
but the way we work, learn and live from then on. Built with [Astro](https://astro.build)
and published on GitHub Pages.

## Run it locally

Needs Node 22.23 or newer.

```sh
npm install
npm run dev      # http://localhost:4321/
npm run build    # static site in dist/
npm run check    # type-check .astro and .ts files
npm test         # check that drafts and scheduled posts stay hidden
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
draft: true             # drafts are never built, whatever the date; remove when ready
social:                 # optional: where the post is discussed
  - name: LinkedIn
    url: https://www.linkedin.com/posts/...
---

Your post here.

<div class="try">

**Try this.** The practical step for the week.

</div>
```

### Schedule a post

Set `date` to the day it should appear, remove `draft: true` and merge. Until then the post is
left out of the site: no page, no place in the lists or the RSS feed. The site is rebuilt
four times every morning, at 00:17, 01:17, 03:17 and 05:17 UTC (add one hour for Belgium in winter,
two in summer), and the post appears with the first build on or after its date.

- The repository is public, so the post's text can be read on GitHub as soon as it is pushed.
- Use a date without a time. It counts from midnight UTC, which is 01:00 in Belgium in winter and
  02:00 in summer.
- GitHub can start a scheduled run hours late or skip one, which is why there are four. It disables the daily rebuild
  after 60 days without activity in the repository. Enable it again under **Actions → Daily rebuild**.
  Deploys on merge are a separate workflow, so they keep working.
- To publish straight away, set `date` to today and merge. If a scheduled post didn't appear, use
  **Actions → Deploy to GitHub Pages → Run workflow**.

### Update a published post

When you change what a published post says, add a line to `updates` in its frontmatter:

```yaml
updates:
  - date: 2027-01-14
    note: 'Added a reader''s example to the second section.'
```

The top of the post shows the latest date as "revised", and the list appears at the end with a
link to the full history on GitHub. Typo fixes don't need a line.

A check on pull requests warns when the title, description or text of a published post changed
without a new line. It never blocks the merge. To run it yourself, comparing with `main`:

```sh
npm run check:updates
```

## Social links

Fill in the handles in `src/config.ts`. Empty entries stay hidden.

## Deploy

Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.
`.github/workflows/daily-rebuild.yml` starts that same workflow several times every morning to publish scheduled posts.
One-time setup: in the repository, go to **Settings → Pages → Build and deployment** and set
**Source** to **GitHub Actions**. On GitHub Free, Pages requires a public repository.

The workflow reads the address from the repository's Pages settings, so it needs no
configuration: the site is served at `https://<owner>.github.io/<repo>/` (or
`https://<owner>.github.io/` for a repository named `<owner>.github.io`). Local builds use
`http://localhost:4321/`.

### Custom domain

1. Point the domain's DNS at GitHub Pages ([GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)).
   It's worth [verifying the domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
   too, so nobody else can take it over.
2. In **Settings → Pages → Custom domain**, enter the domain and save. Don't commit a
   `public/CNAME` file: with GitHub Actions deploys it is ignored, and the setting is what counts.
   HTTPS is handled by GitHub: once the DNS check passes, it requests a free certificate (from
   Let's Encrypt) and renews it for you. That can take up to 24 hours; when it's ready, tick
   **Enforce HTTPS** on the same page.
3. Re-run the deploy workflow (or push to `main`). The build picks up the domain from the Pages
   settings and serves the site from its root.

To build for a different address than the Pages settings give, add repository variables in
**Settings → Secrets and variables → Actions → Variables**: `SITE_URL` (the full address with
`https://`, e.g. `https://example.com`) and, only if the site lives in a subfolder, `BASE_PATH`
(e.g. `/blog`). Unset or empty variables are ignored.

### Forks

Pages settings and variables aren't copied to forks, so a fork deploys to its own `github.io`
address. In the fork, enable workflows in the **Actions** tab, set **Settings → Pages → Source**
to **GitHub Actions**, and update the owner-specific details in `src/config.ts` and the About page.
GitHub disables scheduled workflows in forks by default, so enable **Daily rebuild** separately if
you want to schedule posts.

## License

Code: [MIT](LICENSE). Writing: [CC BY 4.0](LICENSE-CONTENT.md).
