import { getCollection, type CollectionEntry } from 'astro:content';
import { isPublished } from './published';

export type Post = CollectionEntry<'posts'>;

// One moment for the whole build, so every page and the feed agree on what is published.
const builtAt = new Date();

/**
 * All published posts, newest first. Use this instead of getCollection('posts'), so drafts and
 * posts dated in the future stay hidden. A scheduled post appears with the first build on or
 * after its date.
 */
export async function getPublishedPosts(): Promise<Post[]> {
  return (await getCollection('posts', ({ data }) => isPublished(data, builtAt)))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
