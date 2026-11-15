import type { BlogAuthor } from '@sayakm/blog-theme/blog';
import { createContentSources } from '@sayakm/blog-theme/source';
import { blog, pages } from '@/.source/server';

export const { blogSource, blogLlms, pageSource } = createContentSources(blog, pages);

const authors = {
  garud: {
    name: 'Garud Karmadei',
    title: 'Author',
    url: 'https://sayakm.me',
    image: '/images/site/author.png',
    bio: 'Architect, builder and occasional trader. Loves to build walls and towers.',
    location: 'Nones, Innis Galia, Danu',
    imageCredit: {
      kind: 'screenshot',
      creator: 'Garud Karmadei',
      creatorUrl: 'https://garudkarmadei.blog/',
      provider: 'Pax Dei',
      providerUrl: 'https://playpaxdei.com/',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
  },
};

export const blogAuthors: Record<string, BlogAuthor> = authors;
