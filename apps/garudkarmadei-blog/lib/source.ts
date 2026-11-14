import type { BlogAuthor } from '@sayakm/blog-theme/blog';
import { createContentSources } from '@sayakm/blog-theme/source';
import { blog } from '@/.source/server';

export const { blogSource, blogLlms } = createContentSources(blog);

const authors = {
  garud: {
    name: 'Garud Karmadei',
    title: 'Author',
    url: 'https://sayakm.me',
    image: '/images/site/author.png',
    location: 'Nones, Innis Galia, Danu',
    imageCredit: {
      kind: 'screenshot',
      creator: 'Sayak Mukhopadhyay',
      provider: 'Pax Dei',
      providerUrl: 'https://playpaxdei.com/',
    },
  },
};

export const blogAuthors: Record<string, BlogAuthor> = authors;
