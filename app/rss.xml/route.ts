import { getRSS } from '@/lib/rss';
import { blogAuthors, blogSite } from '@/lib/site';
import { blogSource } from '@/lib/source';

export const dynamic = 'force-static';
export const revalidate = false;

export async function GET() {
  return new Response(await getRSS(blogSource, blogAuthors, blogSite), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
