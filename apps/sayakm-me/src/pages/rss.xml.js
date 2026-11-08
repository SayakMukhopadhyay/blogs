import { buildRss } from '@sayakm/blog-theme/rss';
import { siteConfig } from '../site';
export async function GET(context) {
  return buildRss(context, siteConfig);
}
