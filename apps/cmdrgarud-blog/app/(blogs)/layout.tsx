import { BlogLayout } from '@sayakm/blog-theme/layouts/blog';
import { appName } from '@/lib/shared';

export default function Layout(props: LayoutProps<'/'>) {
  return <BlogLayout {...props} appName={appName} />;
}
