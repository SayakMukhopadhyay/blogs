import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { blogSite } from '@/lib/site';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <HomeLayout {...baseOptions(blogSite)} slots={{ header: SiteHeader }}>
      <div id="main" tabIndex={-1} className="min-w-0 flex-1">
        {children}
        <SiteFooter />
      </div>
    </HomeLayout>
  );
}
