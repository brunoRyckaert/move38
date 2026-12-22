# Move 38 site: notes for Claude

"The author" below means the human you are working for: the person whose GitHub account
this session uses and who owns the work. It is usually the repository owner, but in a fork
or a contribution it is whoever is doing that work.

## Commits
- Always author and commit as the author, never as Claude. Derive the identity from the
  author's GitHub account rather than hardcoding it, and stop if the lookup fails:
  ```sh
  read -r login id < <(gh api user --jq '"\(.login) \(.id)"') || true
  if [ -z "$login" ] || [ -z "$id" ]; then
    echo "Could not read the GitHub account with gh; ask the author" >&2
  else
    name=$(gh api user --jq '.name // .login')
    git config user.name "$name"
    git config user.email "$id+$login@users.noreply.github.com"
  fi
  ```
  If the lookup fails, don't guess and don't commit: ask the author for the name and GitHub
  noreply address to use. Never take the identity from an existing git config, which may be
  Claude's own.
- Set these in every fresh clone before the first commit, and check
  `git log --format='%an <%ae> | %cn <%ce>'` before pushing.
- Only use the GitHub noreply address (`<id>+<login>@users.noreply.github.com`), never a
  personal email address.

## Branches
- `main` is protected: only the repository owner merges. Work on a branch and open a pull
  request; don't push to `main`.

## Content
- Posts live in `src/content/posts/`. Keep `draft: true` until the author says a post is
  ready to publish.
- When you change what a published post says, add a dated line to its `updates` list (see
  README, "Update a published post"). Typo fixes don't need one.
- Write in the author's voice, plain and personal, from their perspective. Verify facts and
  cite sources.

## Checks
- `npm run build` and `npm run check` must pass before pushing.
