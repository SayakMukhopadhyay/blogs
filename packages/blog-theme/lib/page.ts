import { pageSchema } from 'fumadocs-core/source/schema';
import type { DocCollectionEntry } from 'fumadocs-mdx/runtime/server';
import { z } from 'zod';
import { imageCreditSchema } from '@sayakm/blog-theme/blog';

export const customPageSchema = pageSchema.extend({
  title: z.string().trim().min(1),
  updated: z.iso.datetime().or(z.date()).optional(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  imageCredit: imageCreditSchema.optional(),
  imageCredits: z.array(imageCreditSchema.extend({ asset: z.string() })).optional(),
});

export type CustomPageData = DocCollectionEntry<string, z.output<typeof customPageSchema>>;
