import { GET as getRSS } from '@sayakm/blog-theme/routes/rss';
import { blogAuthors, blogSource } from '@/lib/source';
import { blogSite } from '@/lib/shared';

export const dynamic = 'force-static';
export const revalidate = false;
export function GET() {
  return getRSS(blogSource, blogAuthors, blogSite);
}
