/**
 * Is a post visible at the moment `now`? Drafts never are, and a post dated in the future isn't
 * yet. A date means midnight UTC. Kept free of Astro imports so scripts and tests can use it too.
 */
export function isPublished(post: { draft?: boolean; date: Date }, now: Date): boolean {
  return !post.draft && post.date.valueOf() <= now.valueOf();
}
