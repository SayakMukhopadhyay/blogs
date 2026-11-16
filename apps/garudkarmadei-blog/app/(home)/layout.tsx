import { HomeLayout } from '@sayakm/blog-theme/layouts/home';
import { blogSite } from '@/lib/shared';

export default function Layout(props: LayoutProps<'/'>) {
  return <HomeLayout {...props} site={blogSite} />;
}
