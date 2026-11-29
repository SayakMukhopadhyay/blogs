import type { Metadata } from 'next';
import { blogSource, pageSource } from '@/lib/source';
import ArticlePage, { getArticleMetadata } from '@/app/(home)/[slug]/article';
import StandalonePage, { getStandaloneMetadata } from '@/app/(home)/[slug]/standalone';

export default async function EntryPage({ params }: PageProps<'/[slug]'>) {
  const { slug } = await params;
  if (pageSource.getPage([slug])) return <StandalonePage slug={slug} />;

  return <ArticlePage slug={slug} />;
}

export function generateStaticParams() {
  const sources = [
    { label: 'blog posts', pages: blogSource.getPages() },
    { label: 'standalone pages', pages: pageSource.getPages() },
  ];

  return sources.flatMap(({ label, pages }) =>
    pages.map(({ slugs }) => {
      const [slug] = slugs;
      if (slugs.length !== 1 || !slug || slug === '.' || slug === '..' || /[\\/?#]/.test(slug)) {
        throw new Error(`${label} must use a single root slug, received "${slugs.join('/')}".`);
      }
      return { slug };
    }),
  );
}

export async function generateMetadata({ params }: PageProps<'/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  return pageSource.getPage([slug]) ? getStandaloneMetadata(slug) : getArticleMetadata(slug);
}
