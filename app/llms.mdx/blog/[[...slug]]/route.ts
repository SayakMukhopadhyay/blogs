import { blogLlms, blogSource } from '@/lib/source';
import { getPageMarkdownUrl } from '@/lib/shared';
import { notFound } from 'next/navigation';

export const revalidate = false;

export async function GET(_req: Request, { params }: RouteContext<'/llms.mdx/blog/[[...slug]]'>) {
  const { slug } = await params;
  // remove the appended "content.md"
  const page = blogSource.getPage(slug?.slice(0, -1));
  if (!page) {
    notFound();
  }

  return new Response(await blogLlms.page(page), {
    headers: {
      'Content-Type': 'text/markdown',
    },
  });
}

export function generateStaticParams() {
  return blogSource.getPages().map((page) => {
    return {
      slug: getPageMarkdownUrl(page).segments,
    };
  });
}
