import { pageSchema } from 'fumadocs-core/source/schema';
import { z } from 'zod';
import { imageCreditSchema } from '@/lib/blog';

export const customPageSchema = pageSchema.extend({
  title: z.string().trim().min(1),
  draft: z.boolean().optional(),
  updated: z.iso.datetime().or(z.date()).optional(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  imageCredit: imageCreditSchema.optional(),
  imageCredits: z.array(imageCreditSchema.extend({ asset: z.string() })).optional(),
});
