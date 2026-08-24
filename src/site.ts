import type { SiteConfig } from './config/types';
import logoImage from './assets/site/logo.png';
import coverImage from './assets/site/cover.jpg';
import authorImage from './assets/site/author.jpg';

export const siteConfig: SiteConfig = {
  title: "Sayak's Blog",
  description: "Overengineering everything",
  locale: "en",
  timezone: "Asia/Kolkata",
  accentColor: "#e3c859",
  logo: logoImage,
  cover: {
    image: coverImage,
    alt: "Close-up view of the gears inside an antique watch.",
    credit: {
      kind: 'photo',
      creator: 'Josh Redd',
      creatorUrl: 'https://unsplash.com/@joshredd',
      provider: 'Unsplash',
      providerUrl: 'https://unsplash.com/',
      sourcePageUrl: 'https://unsplash.com/photos/zBtM8P2OaeA',
      licenseUrl: 'https://unsplash.com/license'
    }
  },
  author: {
    name: "Sayak Mukhopadhyay",
    slug: "sayak",
    bio: "Developer, engineer, running after the next shiny piece of technology",
    location: "Kolkata, India",
    profileImage: authorImage,
    profileAlt: "Sayak Mukhopadhyay",
    website: null
  },
  navigation: [
  {
    "label": "Home",
    "href": "/"
  },
  {
    "label": "Uses",
    "href": "/uses/"
  },
  {
    "label": "About Me",
    "href": "/about-me/"
  },
  {
    "label": "GitHub",
    "href": "https://github.com/SayakMukhopadhyay"
  },
  {
    "label": "LinkedIn",
    "href": "https://www.linkedin.com/in/sayak-mukhopadhyay-90852790/"
  }
],
  tagLabels: {}
};
