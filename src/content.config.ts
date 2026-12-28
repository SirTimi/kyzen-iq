import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Articles written in the editor at /admin/articles/. Each one is a folder:
// src/content/articles/<slug>/index.md, with its pictures beside it.
const articles = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      category: z.enum(['Briefs', 'Protocols', 'Perspectives', 'Field Notes']),
      date: z.coerce.date(),
      image: image().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { articles };
