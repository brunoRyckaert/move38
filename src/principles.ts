import { getCollection, type CollectionEntry } from 'astro:content';

export type Principle = CollectionEntry<'principles'>;

/** URL slug without the ordering prefix, so reordering files never changes a link. */
export const principleSlug = (p: Principle) => p.id.replace(/^\d+-/, '');

/** All principles, in their numbered order. */
export async function getPrinciples(): Promise<Principle[]> {
  return (await getCollection('principles')).sort((a, b) => a.data.number - b.data.number);
}
