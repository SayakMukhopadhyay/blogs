import { HomeLayout } from './home';
import type { BlogSite } from '../lib/site';

export function BlogLayout(props: LayoutProps<'/'> & { site: BlogSite }) {
  return <HomeLayout {...props} />;
}
