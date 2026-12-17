# Move 38 site: notes for Claude

## Commits
- Always author and commit as Bruno, never as Claude:
  `git config user.name "Bruno"` and
  `git config user.email "22587949+brunoRyckaert@users.noreply.github.com"`.
  Set these in every fresh clone before the first commit, and check `git log --format='%an <%ae> | %cn <%ce>'` before pushing.
- Never use a personal email address in commits.

## Branches
- `main` is protected: only Bruno merges. Work on a branch and open a pull request; don't push to `main`.

## Content
- Posts live in `src/content/posts/`. Keep `draft: true` until Bruno says a post is ready to publish.
- Write in Bruno's voice, plain and personal. Verify facts and cite sources.

## Checks
- `npm run build` and `npm run check` must pass before pushing.
