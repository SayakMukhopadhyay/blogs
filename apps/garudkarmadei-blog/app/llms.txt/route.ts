import { GET as getIndex } from '@sayakm/blog-theme/routes/llms';
import { blogLlms } from '@/lib/source';

export const revalidate = false;
export function GET() {
  return getIndex(blogLlms);
}
