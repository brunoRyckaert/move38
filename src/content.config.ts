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

// The seven principles behind Move 38. One file per principle; `number` sets the order.
const principles = defineCollection({
  loader: glob({ base: './src/content/principles', pattern: '**/*.md' }),
  schema: z.object({
    number: z.number().int().positive(),
    title: z.string(),
    summary: z.string(),
    // Shows an "early draft" notice on the page. Unlike posts, principle pages are always built.
    earlyDraft: z.boolean().default(true),
  }),
});

export const collections = { posts, principles };
