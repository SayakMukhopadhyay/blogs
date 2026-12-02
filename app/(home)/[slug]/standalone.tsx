import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { TOCProvider } from 'fumadocs-ui/components/toc';
import { BlogTitle, BlogTitleText } from '@/components/blog';
import { ArticleContents, ArticleContentsPopover } from '@/components/blog/article-contents';
import { ContentShell } from '@/components/blog/content-shell';
import { Hero } from '@/components/blog/hero';
import { ReadingLayout } from '@/components/blog/reading-layout';
import { getMDXComponents } from '@/components/mdx';
import { ScrollControl } from '@/components/scroll-control';
import { cn } from '@/lib/cn';
import type { pageSource } from '@/lib/source';
import { blogSite } from '@/lib/site';
import { blogImageSize, getPageImageUrl } from '@/lib/shared';
import { heroCopyColumn, wideContentWidth } from '@/lib/styles';

export default function StandalonePage({ slug, source }: { slug: string; source: typeof pageSource }) {
  const page = source.getPage([slug]);
  if (!page) {
    notFound();
  }
  const MDX = page.data.body;
  const title = (
    <BlogTitle className="text-[clamp(37px,4.9vw,66px)] leading-[1.08] font-[450] tracking-[-0.055em] text-balance wrap-anywhere max-sm:text-[38px]">
      <BlogTitleText title={page.data.title} />
    </BlogTitle>
  );

  return (
    <TOCProvider
      toc={[
        { title: page.data.toc.length ? 'Introduction' : 'The page', url: '#page-text', depth: 2 },
        ...page.data.toc,
      ]}
    >
      <article className="relative isolate">
        <ArticleContentsPopover />
        {page.data.image ? (
          <Hero
            key={page.url}
            as="header"
            data-page-hero=""
            image={page.data.image}
            imageAlt={page.data.imageAlt}
            imageCredit={page.data.imageCredit}
            targetSelector="[data-page-surface]"
          >
            {title}
          </Hero>
        ) : (
          <header className={cn(wideContentWidth, 'py-8 max-sm:py-6')}>
            <div className={heroCopyColumn}>{title}</div>
          </header>
        )}
        <ContentShell
          as="div"
          surface="opaque"
          overlap={Boolean(page.data.image)}
          data-page-surface=""
          className="pt-8 pb-12 max-md:pt-6.25 print:mt-0!"
        >
          <ReadingLayout rightSidebar={<ArticleContents />}>
            <span id="page-text" className="block h-px" aria-hidden="true" />
            <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
          </ReadingLayout>
        </ContentShell>
      </article>
      <ScrollControl target="page-text" label="Scroll to page content" />
    </TOCProvider>
  );
}

export function getStandaloneMetadata(slug: string, source: typeof pageSource): Metadata {
  const page = source.getPage([slug]);
  if (!page) {
    notFound();
  }

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      type: 'website',
      title: page.data.title,
      description: page.data.description,
      siteName: blogSite.name,
      url: page.url,
      images: [{ ...blogImageSize, url: getPageImageUrl(page).url, alt: page.data.title }],
    },
  };
}
