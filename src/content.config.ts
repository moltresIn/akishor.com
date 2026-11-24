import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(), // one line on the home page
    lede: z.string(), // big intro line on the case study
    year: z.string(),
    kind: z.string().default('Personal project'),
    tags: z.array(z.string()).default([]),
    order: z.number(), // position on the home page
    links: z.array(z.object({ label: z.string(), href: z.string(), primary: z.boolean().default(false) })).default([]),
    related: z.object({ label: z.string(), href: z.string() }).optional(),
    draft: z.boolean().default(false),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date().optional(), // unset until published
    related: z.object({ label: z.string(), href: z.string() }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, writing };
