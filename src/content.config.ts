import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    type: z
      .enum(['Story', 'Research', 'Experiment', 'Reflection', 'Reader contribution', 'Expert perspective'])
      .default('Reflection'),
    series: z.string().optional(),
    draft: z.boolean().default(false),
    // Where this post is discussed on social media. Shown at the end of the post.
    social: z.array(z.object({ name: z.string(), url: z.url() })).default([]),
  }),
});

export const collections = { posts };
