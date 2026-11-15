import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { gitConfig } from './shared';
import type { BlogSite } from './site';

export function baseOptions(site: BlogSite): BaseLayoutProps {
  return {
    nav: {
      title: site.name,
    },
    links: site.pages.map((page) => ({ text: page.title, url: page.url, active: 'url' })),
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    themeSwitch: { enabled: false },
  };
}
