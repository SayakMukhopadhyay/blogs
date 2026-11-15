import { HomeLayout as FumadocsHomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '../lib/layout.shared';
import { SiteHeader } from '../components/site-header';
import type { BlogSite } from '../lib/site';
import { SiteFooter } from '../components/site-footer';

export function HomeLayout({ site, children }: LayoutProps<'/'> & { site: BlogSite }) {
  return (
    <FumadocsHomeLayout {...baseOptions(site)} slots={{ header: SiteHeader }}>
      <div id="main" tabIndex={-1} className="min-w-0 flex-1">
        {children}
        <SiteFooter site={site} />
      </div>
    </FumadocsHomeLayout>
  );
}
