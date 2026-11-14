import { HomeLayout } from '@sayakm/blog-theme/layouts/home';
import { appName } from '@/lib/shared';

export default function Layout(props: LayoutProps<'/'>) {
  return <HomeLayout {...props} appName={appName} />;
}
