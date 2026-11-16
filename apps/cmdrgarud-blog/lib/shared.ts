import type { BlogSite } from '@sayakm/blog-theme/site';
import { pageSource } from '@/lib/source';

export const appName = 'CMDR Garud';
export const appDescription = 'Into the Black';
export const appUrl = 'https://cmdrgarud.blog';

export const blogSite: BlogSite = {
  name: appName,
  description: appDescription,
  url: appUrl,
  logo: '/images/site/logo.png',
  pages: pageSource.getPages().map((page) => ({ title: page.data.title, url: page.url })),
  cover: {
    src: '/images/site/cover.png',
    alt: 'A ringed planet against the darkness of space in Elite Dangerous.',
  },
};
