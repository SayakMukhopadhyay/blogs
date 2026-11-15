import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { BlogBody, BlogDate, BlogDescription, BlogPostNav, BlogTags, BlogTitle } from '../components/blog';
import { getMDXComponents } from '../components/mdx';
import { type BlogAuthor, findPost, getPosts } from '../lib/blog';
import type { BlogSource } from '../lib/source';
import type { BlogSite } from '../lib/site';
import { ArticleCover } from '../components/blog/article-cover';
import { ArticleContents } from '../components/blog/article-contents';
import { BackToWriting } from '../components/blog/back-to-writing';
import { ImageCredit } from '../components/image-credit';
import { ScrollControl } from '../components/scroll-control';
import { TOCProvider } from '../components/toc';
import { cn } from '../lib/cn';
import { backLink, contentWidth, fullStop, readLink } from '../lib/styles';

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function Page({
  params,
  blogSource,
  blogAuthors,
  site,
}: Props & { blogSource: BlogSource; blogAuthors: Record<string, BlogAuthor>; site: BlogSite }) {
  const { slug } = await params;
  const page = blogSource.getPage([slug]);
  const found = page && findPost(getPosts(blogSource.getPages(), blogAuthors), page.url);
  if (!page || !found) notFound();

  const { post, newer, older } = found;
  const MDX = page.data.body;

  return (
    <TOCProvider
      toc={[
        { title: page.data.toc.length ? 'Introduction' : 'The entry', url: '#article-text', depth: 2 },
        ...page.data.toc,
      ]}
      single
    >
      <article className="relative isolate [clip-path:inset(0)] print:[clip-path:none]">
        <ArticleCover post={post} />
        <div
          className={cn(
            'relative z-1 bg-fd-background pt-8 pb-8.75 max-md:pt-6.25',
            post.image ? '-mt-20.5 max-md:-mt-7 motion-reduce:-mt-7 print:mt-0!' : 'mt-0',
          )}
        >
          <header className={cn(contentWidth, '[--page-width:1050px] pb-6.5 max-sm:pb-5.5')}>
            <BackToWriting className={cn(backLink, 'mb-6 inline-block')} />
            <BlogTags
              tags={post.tags}
              className={cn(
                'gap-2.5 text-[#c8c3b8] [&_svg]:hidden',
                '[&_a]:rounded-none [&_a]:bg-transparent [&_a]:p-0 [&_a]:text-[10px] [&_a]:tracking-[0.08em] [&_a]:text-inherit [&_a]:uppercase [&_a]:font-[inherit] [&_a:hover]:underline',
              )}
            />
            <BlogTitle className="mt-3.5 mb-5 max-w-237.5 text-[clamp(37px,4.9vw,66px)] leading-[1.08] font-[450] tracking-[-0.055em] text-balance wrap-anywhere max-sm:mt-3.25 max-sm:mb-4.5 max-sm:text-[38px]">
              {post.title}
              <span className={fullStop}>.</span>
            </BlogTitle>
            <BlogDescription className="max-w-215 text-[15px] leading-[1.8] max-sm:text-[13px]">
              {post.description}
            </BlogDescription>
            <div className="flex flex-wrap items-center gap-5 border-b border-fd-border pt-6.5 pb-6.75 text-[12px] max-sm:gap-x-3.75 max-sm:gap-y-1.75 max-sm:py-5.25">
              {post.authors.map((author) => (
                <strong key={author.name} className="font-[550]">
                  {author.name}
                </strong>
              ))}
              {post.date && <BlogDate date={post.date} className="text-[11px] text-fd-muted-foreground" />}
            </div>
            {post.image && post.imageCredit && (
              <div className="mt-3.75 flex flex-wrap items-baseline gap-x-3 gap-y-1.5 text-[11px] leading-[1.8] text-fd-muted-foreground">
                <span>Cover image</span>
                <ImageCredit
                  credit={post.imageCredit}
                  className="static bg-transparent p-0 text-[11px] text-fd-muted-foreground"
                />
              </div>
            )}
          </header>
          <div
            className={cn(
              contentWidth,
              'grid grid-cols-[190px_minmax(0,700px)] justify-center gap-15 [--page-width:1050px]',
              'max-xl:grid-cols-[170px_minmax(0,700px)] max-xl:gap-8.75 max-lg:grid-cols-[150px_minmax(0,1fr)] max-lg:gap-6.25 max-md:flex max-md:flex-col max-md:gap-0 print:block!',
            )}
          >
            <ArticleContents author={post.authors[0]} />
            <div className="min-w-0 text-[#d0ceca]">
              <BlogBody className="text-[16px] leading-[1.9] [&_img]:h-auto [&_img]:max-w-full [&_img]:object-contain [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_:where(p,li,a)]:wrap-anywhere">
                <span id="article-text" className="block h-px" aria-hidden="true" />
                <MDX components={getMDXComponents({ a: createRelativeLink(blogSource, page) })} />
              </BlogBody>
              <div className="mt-11.25 border-t border-fd-border pt-6.25 max-sm:mt-8.75 max-sm:pt-5.75">
                <p className="text-[12px] text-fd-muted-foreground">
                  Words by {post.authors.map((author) => author.name).join(', ') || site.name}.
                </p>
                <BackToWriting className={readLink}>
                  Back to the notebook <span aria-hidden="true">↗</span>
                </BackToWriting>
              </div>
            </div>
          </div>
          <BlogPostNav
            newer={newer}
            older={older}
            className={cn(
              contentWidth,
              'mt-13.75 border-t border-fd-border pt-8.75 [--page-width:1050px] max-sm:mt-10 max-sm:pt-7 print:hidden',
              '[&>a]:rounded-none [&>a]:border-0 [&>a]:bg-transparent [&>a]:text-lg/normal [&>a]:shadow-none [&>a:hover]:bg-[#242426]',
            )}
            aria-label="More writing"
          />
        </div>
      </article>
      <ScrollControl target="article-text" label="Scroll to article" />
    </TOCProvider>
  );
}

export function generateStaticParams(blogSource: BlogSource) {
  return blogSource.getPages().map((page) => ({ slug: page.slugs[0] }));
}

export async function generateMetadata(props: Props, blogSource: BlogSource): Promise<Metadata> {
  const { slug } = await props.params;
  const page = blogSource.getPage([slug]);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      type: 'article',
      title: page.data.title,
      description: page.data.description,
      ...(page.data.date && { publishedTime: new Date(page.data.date).toISOString() }),
      ...(page.data.image && { images: [page.data.image] }),
    },
  };
}
