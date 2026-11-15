import type { Metadata } from 'next';
import type { BlogAuthor } from '../lib/blog';
import type { BlogSite } from '../lib/site';
import type { BlogSource, CustomPageSource } from '../lib/source';
import { generateRootStaticParams } from '../lib/root-routes';
import ArticlePage, { generateMetadata as getArticleMetadata } from './article';
import StandalonePage, { generateMetadata as getStandaloneMetadata } from './standalone';

type RouteProps = { params: Promise<{ slug: string }> };

export default async function EntryPage({
  pageSource,
  ...props
}: RouteProps & {
  blogSource: BlogSource;
  pageSource: CustomPageSource;
  blogAuthors: Record<string, BlogAuthor>;
  site: BlogSite;
}) {
  const { slug } = await props.params;
  if (pageSource.getPage([slug])) return <StandalonePage pageSource={pageSource} slug={slug} />;

  return <ArticlePage {...props} />;
}

export function generateStaticParams(blogSource: BlogSource, pageSource: CustomPageSource) {
  return generateRootStaticParams([
    { label: 'blog posts', pages: blogSource.getPages() },
    { label: 'standalone pages', pages: pageSource.getPages() },
  ]);
}

export async function generateMetadata(
  props: RouteProps,
  blogSource: BlogSource,
  pageSource: CustomPageSource,
): Promise<Metadata> {
  const { slug } = await props.params;
  if (pageSource.getPage([slug])) return getStandaloneMetadata(pageSource, slug);

  return getArticleMetadata(props, blogSource);
}
