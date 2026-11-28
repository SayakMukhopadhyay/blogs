import type { Metadata } from 'next';
import { generateRootStaticParams } from '@/lib/root-routes';
import { blogSource, pageSource } from '@/lib/source';
import ArticlePage, { getArticleMetadata } from './article';
import StandalonePage, { getStandaloneMetadata } from './standalone';

export default async function EntryPage({ params }: PageProps<'/[slug]'>) {
  const { slug } = await params;
  if (pageSource.getPage([slug])) return <StandalonePage slug={slug} />;

  return <ArticlePage slug={slug} />;
}

export function generateStaticParams() {
  return generateRootStaticParams([
    { label: 'blog posts', pages: blogSource.getPages() },
    { label: 'standalone pages', pages: pageSource.getPages() },
  ]);
}

export async function generateMetadata({ params }: PageProps<'/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  return pageSource.getPage([slug]) ? getStandaloneMetadata(slug) : getArticleMetadata(slug);
}
