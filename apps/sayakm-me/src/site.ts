import type { SiteConfig } from '@sayakm/blog-theme/config';
import logoImage from './assets/site/logo.png';
import coverImage from './assets/site/cover.png';
import authorImage from './assets/site/author.png';

export const siteConfig: SiteConfig = {
  title: "Sayak's Blog",
  description: 'Overengineering everything',
  locale: 'en',
  timezone: 'Asia/Kolkata',
  accentColor: '#e3c859',
  logo: logoImage,
  cover: {
    image: coverImage,
    alt: 'Close-up view of the gears inside an antique watch.',
    focalPoint: { x: 50, y: 50 },
    credit: {
      kind: 'photo',
      creator: 'Josh Redd',
      creatorUrl: 'https://unsplash.com/@joshredd',
      provider: 'Unsplash',
      providerUrl: 'https://unsplash.com/',
      sourcePageUrl: 'https://unsplash.com/photos/zBtM8P2OaeA',
      licenseUrl: 'https://unsplash.com/license',
    },
  },
  author: {
    name: 'Sayak Mukhopadhyay',
    slug: 'sayak',
    bio: 'Developer, engineer, running after the next shiny piece of technology',
    location: 'Kolkata, India',
    profileImage: authorImage,
    profileAlt: 'Sayak Mukhopadhyay',
    profileCredit: {
      kind: 'photo',
      creator: 'Sayak Mukhopadhyay',
    },
    website: null,
  },
  navigation: [
    {
      label: 'Home',
      href: '/',
      icon: 'home',
    },
    {
      label: 'Uses',
      href: '/uses/',
    },
    {
      label: 'About Me',
      href: '/about-me/',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/SayakMukhopadhyay',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/sayak-mukhopadhyay-90852790/',
      icon: 'linkedin',
    },
  ],
  tagLabels: {
    blender: 'Blender',
    'elite-dangerous': 'Elite Dangerous',
    gaea: 'Gaea',
    gamedev: 'GameDev',
    'getting-started': 'Getting Started',
    'ghost-tag': 'Ghost',
    javascript: 'JavaScript',
    kubernetes: 'Kubernetes',
    news: 'News',
    programming: 'Programming',
    rant: 'Rant',
    security: 'Security',
    sysadmin: 'Sysadmin',
    typescript: 'TypeScript',
    'unreal-engine': 'Unreal Engine',
  },
};
