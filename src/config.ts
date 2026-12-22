// Site-wide settings. Edit here; every page reads from this file.
export const SITE = {
  title: 'Move 38',
  tagline: 'Everyone talks about the move the machine made. This is about what the human does next.',
  description:
    'A blog and living project about how we respond once AI has surprised us: not one action, but the way we work, learn and live from then on.',
  author: 'Bruno Ryckaert',
  lang: 'en',
  // Public repository and branch, used to link each post to its full history.
  repo: 'https://github.com/brunoRyckaert/move38',
  branch: 'main',
};

// Social channels. Leave `url` empty to hide a channel until the handle exists.
export const SOCIAL: { name: string; url: string }[] = [
  { name: 'LinkedIn', url: '' },
  { name: 'Bluesky', url: '' },
  { name: 'Mastodon', url: '' },
  { name: 'Substack', url: '' },
  { name: 'GitHub', url: SITE.repo },
];

export const activeSocial = SOCIAL.filter((s) => s.url);

/** Prefix an internal path with the configured base (needed on GitHub Pages project sites). */
export function href(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
