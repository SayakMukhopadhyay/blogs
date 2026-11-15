import type { BlogSite } from '@sayakm/blog-theme/site';

export const appName = "Sayak's Blog";
export const appDescription = 'Overengineering everything';
export const appUrl = 'https://sayakm.me';

export const blogSite: BlogSite = {
  name: appName,
  description: appDescription,
  url: appUrl,
  logo: '/images/site/logo.png',
  cover: {
    src: '/images/site/cover.png',
    alt: 'A close view of interlocking clockwork gears.',
  },
};
