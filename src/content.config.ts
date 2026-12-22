import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  h1: z.string(),
  description: z.string(),
  category: z.string(),
  summaryAnswer: z.string(),
  updatedAt: z.string(),
  sources: z.array(z.string()).default([]),
  relatedLinks: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
});

export const collections = {
  knowledge: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/knowledge' }),
    schema: articleSchema,
  }),
  guides: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
    schema: articleSchema,
  }),
  comparisons: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/comparisons' }),
    schema: articleSchema,
  }),
  troubleshooting: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/troubleshooting' }),
    schema: articleSchema,
  }),
  migrations: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/migrations' }),
    schema: articleSchema,
  }),
  dedicated: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/dedicated' }),
    schema: articleSchema,
  }),
  topics: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/topics' }),
    schema: articleSchema,
  }),
};
