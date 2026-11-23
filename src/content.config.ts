import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const site = defineCollection({
  loader: glob({ pattern: 'site.yaml', base: './src/content' }),
  schema: z.object({
    profile: z.object({
      email: z.string(),
      github: z.string().default(''),
      scholar: z.string().default(''),
      resume: z.string().default(''),
      interests: z.array(z.string()).default([]),
    }),
    news: z.array(z.object({
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, '请使用 YYYY-MM-DD 格式并加引号'),
      text: z.string(),
    })).default([]),
    publications: z.array(z.object({
      title: z.string(),
      authors: z.string(),
      venue: z.string(),
      arxiv: z.string().default(''),
      website: z.string().default(''),
      featured: z.boolean().default(false),
    })).default([]),
    awards: z.array(z.string()).default([]),
  }),
});

export const collections = { site };
