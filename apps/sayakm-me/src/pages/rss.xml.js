import { buildRss } from '@blogs/blog-theme/rss';
import { siteConfig } from '../site';
export async function GET(context) {
  return buildRss(context, siteConfig);
}
