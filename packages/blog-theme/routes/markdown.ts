import type { BlogLlms, BlogSource } from '../lib/source';
import { getBlogMarkdownUrl } from '../lib/shared';
import { notFound } from 'next/navigation';

export const revalidate = false;

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug?: string[] }> },
  blogSource: BlogSource,
  blogLlms: BlogLlms,
) {
  const { slug } = await params;
  // remove the appended "content.md"
  const page = blogSource.getPage(slug?.slice(0, -1));
  if (!page) notFound();

  return new Response(await blogLlms.page(page), {
    headers: {
      'Content-Type': 'text/markdown',
    },
  });
}

export function generateStaticParams(blogSource: BlogSource) {
  return blogSource.getPages().map((page) => ({
    slug: getBlogMarkdownUrl(page).segments,
  }));
}
