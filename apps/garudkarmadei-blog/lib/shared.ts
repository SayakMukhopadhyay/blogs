import type { BlogSite } from '@sayakm/blog-theme/site';

export const appName = 'Garud Karmadei';
export const appDescription = 'The diary of Garud';
export const appUrl = 'https://garudkarmadei.blog';

export const blogSite: BlogSite = {
  name: appName,
  description: appDescription,
  url: appUrl,
  logo: '/images/site/logo.png',
  cover: {
    src: '/images/site/cover.png',
    alt: 'A cloaked figure overlooking a broad river valley in Pax Dei.',
  },
};
