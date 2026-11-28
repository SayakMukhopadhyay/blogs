import { blogSource } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

export const revalidate = false;

export const { staticGET: GET } = createFromSource(blogSource, {
  // https://docs.orama.com/docs/orama-js/supported-languages
  language: 'english',
});
