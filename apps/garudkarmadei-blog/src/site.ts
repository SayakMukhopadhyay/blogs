import type { SiteConfig } from '@sayakm/blog-theme/config';
import logoImage from './assets/site/logo.png';
import coverImage from './assets/site/cover.png';
import authorImage from './assets/site/author.png';

export const siteConfig: SiteConfig = {
  title: 'Garud Karmadei',
  description: 'The diary of Garud',
  locale: 'en',
  timezone: 'Asia/Kolkata',
  accentColor: '#22ff4d',
  logo: logoImage,
  cover: {
    image: coverImage,
    alt: 'A character overlooking a lakeside settlement in Pax Dei.',
    focalPoint: { x: 50, y: 50 },
    credit: {
      kind: 'screenshot',
      creator: 'Sayak Mukhopadhyay',
      provider: 'Pax Dei',
      providerUrl: 'https://playpaxdei.com/',
    },
  },
  author: {
    name: 'Garud Karmadei',
    slug: 'garud',
    bio: null,
    location: 'Nones, Innis Galia, Danu',
    profileImage: authorImage,
    profileAlt: 'Garud Karmadei',
    profileCredit: {
      kind: 'screenshot',
      creator: 'Sayak Mukhopadhyay',
      provider: 'Pax Dei',
      providerUrl: 'https://playpaxdei.com/',
    },
    website: 'https://sayakm.me',
  },
  navigation: [
    {
      label: 'Home',
      href: '/',
      icon: 'home',
    },
  ],
  tagLabels: {
    ea: 'EA',
    news: 'News',
    sanctuary: 'Sanctuary',
  },
};
