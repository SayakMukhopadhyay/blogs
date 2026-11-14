import type { BlogLlms } from '../lib/source';

export const revalidate = false;

export async function GET(blogLlms: BlogLlms) {
  return new Response(await blogLlms.index(), { headers: { 'Content-Type': 'text/plain' } });
}
