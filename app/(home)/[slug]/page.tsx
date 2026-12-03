import type { Metadata } from 'next';
import { draftsRoute } from '@/lib/shared';
import { blogSource, pageSource, previewSources } from '@/lib/source';
import ArticlePage, { getArticleMetadata } from '@/app/(home)/[slug]/article';
import DraftsPage from '@/app/(home)/[slug]/drafts';
import StandalonePage, { getStandaloneMetadata } from '@/app/(home)/[slug]/standalone';

export const dynamicParams = false;

const draftsSlug = draftsRoute.slice(1);

function getEntry(slug: string) {
  const segments = [slug];
  if (pageSource.getPage(segments)) {
    return { kind: 'page', source: pageSource } as const;
  }
  if (blogSource.getPage(segments)) {
    return { kind: 'post', source: blogSource } as const;
  }
  if (previewSources?.pages.getPage(segments)) {
    return { kind: 'page', source: previewSources.pages } as const;
  }
  return { kind: 'post', source: previewSources?.blog ?? blogSource } as const;
}

export default async function EntryPage({ params }: PageProps<'/[slug]'>) {
  const { slug } = await params;
  if (previewSources && slug === draftsSlug) {
    return <DraftsPage sources={previewSources} />;
  }

  const entry = getEntry(slug);
  if (entry.kind === 'page') {
    return <StandalonePage slug={slug} source={entry.source} />;
  }

  return <ArticlePage slug={slug} source={entry.source} />;
}

export function generateStaticParams() {
  const sources = [
    { label: 'blog posts', pages: (previewSources?.blog ?? blogSource).getPages() },
    { label: 'standalone pages', pages: (previewSources?.pages ?? pageSource).getPages() },
  ];

  const routes = sources.flatMap(({ label, pages }) => {
    return pages.map(({ slugs }) => {
      const [slug] = slugs;
      if (slugs.length !== 1 || !slug || slug === '.' || slug === '..' || /[\\/?#]/.test(slug)) {
        throw new Error(`${label} must use a single root slug, received "${slugs.join('/')}".`);
      }
      return { slug };
    });
  });
  if (previewSources) {
    routes.push({ slug: draftsSlug });
  }

  return routes;
}

export async function generateMetadata({ params }: PageProps<'/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  if (previewSources && slug === draftsSlug) {
    return { title: 'Drafts' };
  }

  const entry = getEntry(slug);
  return entry.kind === 'page' ? getStandaloneMetadata(slug, entry.source) : getArticleMetadata(slug, entry.source);
}
