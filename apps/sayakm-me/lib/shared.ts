import type { BlogSite } from '@sayakm/blog-theme/site';
import { pageSource } from '@/lib/source';

export const appName = "Sayak's Blog";
export const appDescription = 'Overengineering everything';
export const appUrl = 'https://sayakm.me';

export const blogSite: BlogSite = {
  name: appName,
  description: appDescription,
  url: appUrl,
  logo: '/images/site/logo.png',
  pages: pageSource.getPages().map((page) => ({ title: page.data.title, url: page.url })),
  cover: {
    src: '/images/site/cover.png',
    alt: 'A close view of interlocking clockwork gears.',
  },
};
