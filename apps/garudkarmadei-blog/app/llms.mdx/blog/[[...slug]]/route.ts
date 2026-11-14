import { GET as getMarkdown, generateStaticParams as getStaticParams } from '@sayakm/blog-theme/routes/markdown';
import { blogLlms, blogSource } from '@/lib/source';

export const revalidate = false;
export function generateStaticParams() {
  return getStaticParams(blogSource);
}

export function GET(request: Request, context: RouteContext<'/llms.mdx/blog/[[...slug]]'>) {
  return getMarkdown(request, context, blogSource, blogLlms);
}
