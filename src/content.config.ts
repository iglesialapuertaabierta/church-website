import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const bibleVerses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/bible-verses' }),
  schema: z.object({
    title: z.string(),
    month: z.string(),
    reference: z.string(),
    locale: z.enum(['en', 'es']),
  }),
});

export const collections = { 'bible-verses': bibleVerses };
