import type { BlogAuthor } from '@sayakm/blog-theme/blog';
import { createContentSources } from '@sayakm/blog-theme/source';
import { blog, pages } from '@/.source/server';

export const { blogSource, blogLlms, pageSource } = createContentSources(blog, pages);

const authors = {
  garud: {
    name: 'CMDR Garud',
    title: 'Author',
    url: 'https://sayakm.me',
    image: '/images/site/author.png',
    bio: 'Explorer, trader and occasional bounty hunter. Loves his Asp Explorer, Antrix. Always on the lookout for new mysteries.',
    location: "Carpini Terminal, Qa'wakana",
    imageCredit: {
      kind: 'screenshot',
      creator: 'CMDR Garud',
      creatorUrl: 'https://cmdrgarud.blog/',
      provider: 'Elite Dangerous',
      providerUrl: 'https://www.elitedangerous.com/',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
  },
};

export const blogAuthors: Record<string, BlogAuthor> = authors;
