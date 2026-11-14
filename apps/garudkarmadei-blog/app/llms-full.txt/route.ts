import { GET as getFull } from '@sayakm/blog-theme/routes/llms-full';
import { blogLlms } from '@/lib/source';

export const revalidate = false;
export function GET() {
  return getFull(blogLlms);
}
