import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { gitConfig } from '@/lib/shared';
import type { BlogSite } from '@/lib/site';

export function baseOptions(site: BlogSite): BaseLayoutProps {
  return {
    nav: {
      title: site.name,
    },
    links: [
      { text: 'Tags', url: '/tags', active: 'nested-url' },
      ...site.pages.map((page) => ({ text: page.title, url: page.url, active: 'url' as const })),
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    themeSwitch: { enabled: false },
  };
}
