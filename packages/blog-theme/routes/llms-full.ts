import type { BlogLlms } from '../lib/source';

export const revalidate = false;

export async function GET(blogLlms: BlogLlms) {
  return new Response(await blogLlms.full(), { headers: { 'Content-Type': 'text/plain' } });
}
