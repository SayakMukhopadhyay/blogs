import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { draftsRoute, gitConfig } from '@/lib/shared';
import type { BlogSite } from '@/lib/site';

export function baseOptions(site: BlogSite): BaseLayoutProps {
  return {
    nav: {
      title: site.name,
    },
    links: [
      ...(process.env.NODE_ENV === 'development' ? [{ text: 'Drafts', url: draftsRoute }] : []),
      { text: 'Tags', url: '/tags', active: 'nested-url' },
      ...site.pages.map((page) => {
        return { text: page.title, url: page.url, active: 'url' as const };
      }),
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    themeSwitch: { enabled: false },
  };
}
