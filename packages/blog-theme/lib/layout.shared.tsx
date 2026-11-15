import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { gitConfig } from './shared';
import type { BlogSite } from './site';

export function baseOptions(site: BlogSite): BaseLayoutProps {
  return {
    nav: {
      title: site.name,
      children: (
        <span className="border-l border-fd-border pl-6.25 text-[10px] text-fd-muted-foreground max-lg:hidden">
          {new URL(site.url).hostname}
        </span>
      ),
    },
    links: [
      { text: 'Writing', url: '/#writing', active: 'none' },
      { text: 'The author', url: '/#author', active: 'none' },
      { text: 'Tags', url: '/tags', active: 'nested-url' },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    themeSwitch: { enabled: false },
  };
}
