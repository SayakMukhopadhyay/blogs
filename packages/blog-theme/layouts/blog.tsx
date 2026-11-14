import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '../lib/layout.shared';

export function BlogLayout({ appName, children }: LayoutProps<'/'> & { appName: string }) {
  return <HomeLayout {...baseOptions(appName)}>{children}</HomeLayout>;
}
