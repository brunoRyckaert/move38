// Warns when a published post changed without a new line in its `updates` list.
// Usage: node scripts/check-post-updates.mjs <base>   (compares <base> with the working tree)
// Always a warning, never a failure: typo fixes don't need a line.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

const POSTS = 'src/content/posts/';
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' });

function readPost(source) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(source);
  if (!match) throw new Error('no frontmatter found');
  const data = parse(match[1]) ?? {};
  return {
    // Same rule as src/posts.ts: a post dated in the future isn't published yet.
    published: data.draft !== true && !(new Date(data.date) > new Date()),
    text: JSON.stringify([data.title, data.description, match[2].replace(/\r\n/g, '\n').trim()]),
    updates: (data.updates ?? []).map((u) => JSON.stringify([u.date, u.note])),
  };
}

// GitHub reads annotations from stdout, so file names must not be able to break out of the line.
const escape = (s) =>
  s.replace(/[%\r\n:,]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0')}`);

function warn(file, title, message) {
  if (process.env.GITHUB_ACTIONS) {
    console.log(`::warning file=${escape(file)},title=${title}::${message}`);
  } else {
    console.warn(`${file}: ${message}`);
  }
}

const base = git('merge-base', process.argv[2] ?? 'origin/main', 'HEAD').trim();
// -z output: status, path (and a second path for renames), separated by NUL.
const fields = git('diff', '-z', '--name-status', '-M', '--diff-filter=MR', base, '--', POSTS).split('\0');

let warnings = 0;
while (fields.length > 1) {
  const status = fields.shift();
  const before = fields.shift();
  const after = status.startsWith('R') ? fields.shift() : before;
  if (!before.endsWith('.md') || !after.endsWith('.md')) continue;

  let old, now;
  try {
    old = readPost(git('show', `${base}:${before}`));
    now = readPost(readFileSync(after, 'utf8'));
  } catch (error) {
    warnings++;
    const reason = error.message.split('\n')[0];
    warn(after, 'Post could not be checked', `Could not read the frontmatter, so update notes were not checked: ${reason}`);
    continue;
  }
  if (!old.published || !now.published || old.text === now.text) continue;
  if (now.updates.some((u) => !old.updates.includes(u))) continue;

  warnings++;
  warn(after, 'Post changed without an update note', 'This published post changed, but `updates` has no new line. Add one if readers should know about the change.');
}
console.log(warnings ? `${warnings} post(s) need a look.` : 'No update notes missing.');
