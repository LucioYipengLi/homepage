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
      chinese: z.string().trim().default(""),
    })).default([]),
    publications: z.array(z.object({
      title: z.string(),
      authors: z.string(),
      venue: z.string(),
      paper: z.string().trim().default(''),
      arxiv: z.string().trim().default(''),
      website: z.string().default(''),
      label: z.string().trim().default(''),
      image: z.string().trim().default(''),
      imageAlt: z.string().trim().default(''),
      featured: z.boolean().default(false),
    })).default([]),
    awards: z.array(z.union([
      z.string().transform(title => ({ title, label: '', chinese: '' })),
      z.object({
        title: z.string(),
        chinese: z.string().trim().default(""),
        label: z.string().trim().default(''),
      }),
    ])).default([]),
  }),
});

export const collections = { site };
