import { getSiteProfile } from './profiles';
import { pageSource } from './source';

export interface BlogSite {
  name: string;
  description: string;
  url: string;
  logo: string;
  pages: {
    title: string;
    url: string;
  }[];
  cover: {
    src: string;
    alt: string;
  };
}

const profile = getSiteProfile();

export const blogAuthors = profile.authors;
export const siteCoverCredit = profile.coverCredit;

export const blogSite: BlogSite = {
  name: profile.name,
  description: profile.description,
  url: profile.url,
  logo: '/images/site/logo.png',
  pages: pageSource.getPages().map((page) => ({ title: page.data.title, url: page.url })),
  cover: {
    src: '/images/site/cover.png',
    alt: profile.coverAlt,
  },
};
