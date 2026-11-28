import { getRSS } from '@/lib/rss';

export const dynamic = 'force-static';
export const revalidate = false;

export async function GET() {
  return new Response(await getRSS(), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
