// Content schemas. Add a deck or video by dropping a YAML file into
// src/content/decks/ or src/content/videos/ — see README.md for templates.
// A typo or missing field fails `npm run dev` / `npm run build` with a clear message.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().min(1);

const slide = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('title'), kicker: text, title: text, subtitle: z.string().default('') }),
  z.object({ kind: z.literal('bullets'), kicker: text, title: text, items: z.array(text).min(1) }),
  z.object({
    kind: z.literal('matrix'),
    kicker: text,
    title: text,
    columns: z.array(text).min(1),
    rows: z.array(z.object({ label: text, cells: z.array(z.string()), pick: z.boolean().default(false) })).min(1),
  }),
  z.object({ kind: z.literal('stats'), kicker: text, title: text, stats: z.array(z.object({ value: text, label: text })).min(1) }),
  z.object({ kind: z.literal('flow'), kicker: text, title: text, steps: z.array(z.object({ label: text, sub: z.string().default('') })).min(1) }),
  z.object({
    kind: z.literal('bars'),
    kicker: text,
    title: text,
    unit: z.string().default(''),
    bars: z.array(z.object({ label: text, value: z.number(), tone: z.enum(['gold', 'green', 'muted']).default('muted') })).min(1),
  }),
  z.object({ kind: z.literal('decision'), kicker: text, title: text, quote: text, asks: z.array(text).default([]) }),
]);

const decks = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/decks' }),
  schema: z
    .object({
      title: text,
      tag: text,
      order: z.number().default(100),
      featured: z.boolean().default(true),
      focus: z.array(text).default([]),
      // Optional: a real exported deck in /public (e.g. /decks/my-deck.pdf).
      pdf: z.string().startsWith('/').optional(),
      // Optional: thumbnail image in /public, used when there are no HTML slides.
      cover: z.string().startsWith('/').optional(),
      slides: z.array(slide).default([]),
    })
    .refine((d) => d.slides.length > 0 || d.pdf, { message: 'A deck needs `slides` or a `pdf`.' }),
});

const videos = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/videos' }),
  schema: z.object({
    title: text,
    // Loom or YouTube link — share/watch URLs are converted to embeds automatically.
    url: z.string().url(),
    description: z.string().default(''),
    duration: z.string().optional(),
    order: z.number().default(100),
    // Optional: id of a deck (its file name without .yaml) this video walks through.
    deck: z.string().optional(),
  }),
});

export const collections = { decks, videos };
