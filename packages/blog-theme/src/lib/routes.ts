import type { SiteConfig } from '../config/types';

export function createRoutes(siteConfig: SiteConfig) {
  return {
    postPath: (id: string) => `/${id}/`,
    tagPath: (tag: string) => `/tag/${encodeURIComponent(tag)}/`,
    authorPath: (slug = siteConfig.author.slug) =>
      `/author/${encodeURIComponent(slug)}/`,
    tagLabel: (tag: string) =>
      siteConfig.tagLabels[tag] ??
      tag
        .split('-')
        .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : part))
        .join(' '),
  };
}
