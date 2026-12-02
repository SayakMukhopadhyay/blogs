import { getSiteProfile } from '@/lib/profiles';
import { blogImageSize, getPageImageUrl } from '@/lib/shared';
import { pageSource } from '@/lib/source';

const profile = getSiteProfile();

export const blogAuthors = profile.authors;
export const siteCoverCredit = profile.coverCredit;

export const blogSite = {
  name: profile.name,
  description: profile.description,
  url: profile.url,
  logo: '/images/site/logo.png',
  pages: pageSource.getPages().map((page) => {
    return { title: page.data.title, url: page.url };
  }),
  cover: {
    src: '/images/site/cover.webp',
    alt: profile.coverAlt,
  },
};

export type BlogSite = typeof blogSite;

export function getSiteOpenGraph(url: string) {
  return {
    type: 'website' as const,
    siteName: profile.name,
    url,
    images: [{ ...blogImageSize, url: getPageImageUrl({ slugs: [] }).url, alt: profile.name }],
  };
}
