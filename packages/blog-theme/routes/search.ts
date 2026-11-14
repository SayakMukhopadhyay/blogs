import type { BlogSource } from '../lib/source';
import { createSearchAPI } from 'fumadocs-core/search/server';

export const revalidate = false;

export function createGET(blogSource: BlogSource) {
  // https://docs.orama.com/docs/orama-js/supported-languages
  return createSearchAPI('advanced', {
    language: 'english',
    indexes: blogSource.getPages().map((page) => ({
      id: page.url,
      title: page.data.title,
      description: page.data.description,
      url: page.url,
      structuredData: page.data.structuredData,
    })),
  }).staticGET;
}
