import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { BlogBody, BlogTitle, BlogTitleText } from '../components/blog';
import { ContentShell } from '../components/blog/content-shell';
import { Hero } from '../components/blog/hero';
import { getMDXComponents } from '../components/mdx';
import { ScrollControl } from '../components/scroll-control';
import { cn } from '../lib/cn';
import type { CustomPageSource } from '../lib/source';
import { heroCopyColumn, wideContentWidth } from '../lib/styles';

export default function StandalonePage({ pageSource, slug }: { pageSource: CustomPageSource; slug: string }) {
  const page = pageSource.getPage([slug]);
  if (!page) notFound();
  const MDX = page.data.body;
  const title = (
    <BlogTitle className="text-[clamp(37px,4.9vw,66px)] leading-[1.08] font-[450] tracking-[-0.055em] text-balance wrap-anywhere max-sm:text-[38px]">
      <BlogTitleText title={page.data.title} />
    </BlogTitle>
  );

  return (
    <>
      <article className="relative isolate">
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
          <BlogBody className="mx-auto max-w-225 text-[16px] leading-[1.9] text-[#d0ceca] prose-p:text-justify prose-li:text-justify prose-headings:text-start [&_.not-prose]:text-start [&_img]:h-auto [&_img]:max-w-full [&_img]:object-contain [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:text-start [&_:where(p,li,a)]:wrap-anywhere">
            <span id="page-text" className="block h-px" aria-hidden="true" />
            <MDX components={getMDXComponents({ a: createRelativeLink(pageSource, page) })} />
          </BlogBody>
        </ContentShell>
      </article>
      <ScrollControl target="page-text" label="Scroll to page content" />
    </>
  );
}

export function generateMetadata(pageSource: CustomPageSource, slug: string): Metadata {
  const page = pageSource.getPage([slug]);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      type: 'website',
      title: page.data.title,
      description: page.data.description,
      ...(page.data.image && { images: [page.data.image] }),
    },
  };
}
