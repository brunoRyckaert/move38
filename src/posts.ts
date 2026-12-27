import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

// One moment for the whole build, so every page and the feed agree on what is published.
const builtAt = Date.now();

/**
 * All published posts, newest first. Drafts are left out, and so are posts dated in the future:
 * those appear with the first build on or after their date (a date means midnight UTC).
 */
export async function getPublishedPosts(): Promise<Post[]> {
  return (await getCollection('posts', ({ data }) => !data.draft && data.date.valueOf() <= builtAt))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
