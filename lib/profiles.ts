import type { BlogAuthor, BlogImageCredit } from '@/lib/blog';

interface SiteProfile {
  name: string;
  description: string;
  url: string;
  authors: Record<string, BlogAuthor>;
  coverAlt: string;
  coverCredit: BlogImageCredit;
}

const profiles = {
  'sayakm-me': {
    name: "Sayak's Blog",
    description: 'Overengineering everything',
    url: 'https://sayakm.me',
    authors: {
      sayak: {
        name: 'Sayak Mukhopadhyay',
        title: 'Author',
        url: 'https://sayakm.me',
        image: '/images/site/author.jpg',
        bio: 'Developer, engineer, running after the next shiny piece of technology',
        location: 'Kolkata, India',
        imageCredit: {
          kind: 'photo',
          creator: 'Sayak Mukhopadhyay',
          creatorUrl: 'https://sayakm.me/',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        },
      },
    },
    coverAlt: 'A close view of interlocking clockwork gears.',
    coverCredit: {
      kind: 'photo',
      creator: 'Josh Redd',
      creatorUrl: 'https://unsplash.com/@joshredd',
      provider: 'Unsplash',
      providerUrl: 'https://unsplash.com/',
      sourcePageUrl: 'https://unsplash.com/photos/zBtM8P2OaeA',
      licenseUrl: 'https://unsplash.com/license',
    },
  },
  'cmdrgarud-blog': {
    name: 'CMDR Garud',
    description: 'Into the Black',
    url: 'https://cmdrgarud.blog',
    authors: {
      garud: {
        name: 'CMDR Garud',
        title: 'Author',
        url: 'https://sayakm.me',
        image: '/images/site/author.webp',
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
    },
    coverAlt: 'A ringed planet against the darkness of space in Elite Dangerous.',
    coverCredit: {
      kind: 'screenshot',
      creator: 'CMDR Garud',
      creatorUrl: 'https://cmdrgarud.blog/',
      provider: 'Elite Dangerous',
      providerUrl: 'https://www.elitedangerous.com/',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
  },
  'garudkarmadei-blog': {
    name: 'Garud Karmadei',
    description: 'The diary of Garud',
    url: 'https://garudkarmadei.blog',
    authors: {
      garud: {
        name: 'Garud Karmadei',
        title: 'Author',
        url: 'https://sayakm.me',
        image: '/images/site/author.webp',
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
    },
    coverAlt: 'A cloaked figure overlooking a broad river valley in Pax Dei.',
    coverCredit: {
      kind: 'screenshot',
      creator: 'Garud Karmadei',
      creatorUrl: 'https://garudkarmadei.blog/',
      provider: 'Pax Dei',
      providerUrl: 'https://playpaxdei.com/',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
  },
} satisfies Record<string, SiteProfile>;

export function siteId(): keyof typeof profiles {
  const value = process.env.BLOG_SITE;
  if (value && Object.hasOwn(profiles, value)) {
    return value as keyof typeof profiles;
  }
  throw new Error('Select a site profile: ' + Object.keys(profiles).join(', '));
}

export function getSiteProfile(): SiteProfile {
  return profiles[siteId()];
}
