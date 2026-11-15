import type { BlogAuthor } from '@sayakm/blog-theme/blog';
import { createContentSources } from '@sayakm/blog-theme/source';
import { blog, pages } from '@/.source/server';

export const { blogSource, blogLlms, pageSource } = createContentSources(blog, pages);

const authors = {
  sayak: {
    name: 'Sayak Mukhopadhyay',
    title: 'Author',
    url: 'https://sayakm.me',
    image: '/images/site/author.png',
    bio: 'Developer, engineer, running after the next shiny piece of technology',
    location: 'Kolkata, India',
    imageCredit: {
      kind: 'photo',
      creator: 'Sayak Mukhopadhyay',
      creatorUrl: 'https://sayakm.me/',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
  },
};

export const blogAuthors: Record<string, BlogAuthor> = authors;
