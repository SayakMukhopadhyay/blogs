import type { BlogAuthor } from '../lib/blog';
import { getRSS } from '../lib/rss';
import type { BlogSite } from '../lib/site';
import type { BlogSource } from '../lib/source';

export async function GET(blogSource: BlogSource, blogAuthors: Record<string, BlogAuthor>, blogSite: BlogSite) {
  return new Response(await getRSS(blogSource, blogAuthors, blogSite), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
