// Builds a temporary copy of the site with extra posts, then looks for them in the output.
// This catches a page or feed that forgets to use getPublishedPosts().
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

// Dates far from today, so the result never depends on when the test runs.
const visible = { slug: 'test-visible', date: '2000-01-01', draft: false };
const hidden = [
  { slug: 'test-scheduled', date: '2999-01-01', draft: false },
  { slug: 'test-draft', date: '2000-01-01', draft: true },
  { slug: 'test-scheduled-draft', date: '2999-01-01', draft: true },
];

let site;
let dist;

before(() => {
  site = mkdtempSync(join(tmpdir(), 'move38-'));
  for (const name of ['src', 'public', 'astro.config.mjs', 'package.json', 'tsconfig.json']) {
    cpSync(join(root, name), join(site, name), { recursive: true });
  }
  symlinkSync(join(root, 'node_modules'), join(site, 'node_modules'), 'dir');
  // Astro caches content in node_modules by default, which is the real one here.
  const config = join(site, 'astro.config.mjs');
  writeFileSync(config, readFileSync(config, 'utf8').replace('defineConfig({', "defineConfig({\n  cacheDir: './.cache',"));

  // Only the test posts, so the "Latest" list on the home page always has room for them.
  const posts = join(site, 'src/content/posts');
  for (const file of readdirSync(posts)) rmSync(join(posts, file), { recursive: true });
  for (const { slug, date, draft } of [visible, ...hidden]) {
    writeFileSync(
      join(posts, `${slug}.md`),
      `---\ntitle: ${slug}\ndescription: A test post.\ndate: ${date}\ndraft: ${draft}\n---\n\nText.\n`,
    );
  }

  execFileSync(process.execPath, [join(root, 'node_modules/astro/bin/astro.mjs'), 'build'], {
    cwd: site,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    stdio: ['ignore', 'ignore', 'inherit'],
  });
  dist = join(site, 'dist');
});

after(() => {
  if (site) rmSync(site, { recursive: true, force: true });
});

test('a published post is on its page, in the lists, the sitemap and the RSS feed', () => {
  assert.ok(existsSync(join(dist, `posts/${visible.slug}/index.html`)), 'its page');
  for (const file of ['index.html', 'posts/index.html', 'sitemap-0.xml', 'rss.xml']) {
    assert.ok(readFileSync(join(dist, file), 'utf8').includes(`posts/${visible.slug}/`), file);
  }
});

for (const { slug } of hidden) {
  test(`${slug} appears nowhere in the built site`, () => {
    // Every file and folder name, and every file's contents. The slug is also the title.
    const isMatch = (text) => new RegExp(`${slug}(?!-draft)`).test(text);
    const found = readdirSync(dist, { recursive: true, withFileTypes: true })
      .filter((e) => isMatch(e.name) || (e.isFile() && isMatch(readFileSync(join(e.parentPath, e.name), 'utf8'))))
      .map((e) => join(e.parentPath, e.name).slice(dist.length + 1));
    assert.deepEqual(found, []);
  });
}
