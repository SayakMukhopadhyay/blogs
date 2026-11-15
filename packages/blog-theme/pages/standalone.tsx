import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { BlogBody, BlogTitle } from '../components/blog';
import { getMDXComponents } from '../components/mdx';
import { cn } from '../lib/cn';
import type { CustomPageSource } from '../lib/source';
import { contentWidth } from '../lib/styles';

export default function StandalonePage({ pageSource, slug }: { pageSource: CustomPageSource; slug: string }) {
  const page = pageSource.getPage([slug]);
  if (!page) notFound();
  const MDX = page.data.body;

  return (
    <article className={cn(contentWidth, '[--page-width:900px] py-12')}>
      <BlogTitle className="mb-9 text-[clamp(32px,5vw,50px)] leading-[1.1] font-[450] tracking-[-0.045em]">
        {page.data.title}
      </BlogTitle>
      <BlogBody className="max-w-none text-[16px] leading-[1.9] [&_img]:h-auto [&_img]:max-w-full [&_img]:object-contain [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_:where(p,li,a)]:wrap-anywhere">
        <MDX components={getMDXComponents({ a: createRelativeLink(pageSource, page) })} />
      </BlogBody>
    </article>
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
    },
  };
}
