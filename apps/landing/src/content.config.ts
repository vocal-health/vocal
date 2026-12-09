import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Page text lives in src/content/<language code>/<page>.md.
// section: where the page is linked: "main" (top menu), "footer", or "hidden".
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    metaTitle: z.string().optional(),
    section: z.enum(['main', 'footer', 'hidden']).default('hidden'),
    order: z.number().default(100),
    template: z.enum(['default', 'home', 'volunteer']).default('default'),
  }),
});

export const collections = { pages };
