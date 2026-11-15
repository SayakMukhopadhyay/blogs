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
      <article className="reader">
        <ArticleCover post={post} />
        <div className="article-surface">
          <header className="article-title content-width">
            <BackToWriting />
            <BlogTags tags={post.tags} className="article-tags" />
            <BlogTitle>
              {post.title}
              <span className="full-stop">.</span>
            </BlogTitle>
            <BlogDescription>{post.description}</BlogDescription>
            <div className="article-byline">
              {post.authors.map((author) => (
                <strong key={author.name}>{author.name}</strong>
              ))}
              {post.date && <BlogDate date={post.date} />}
            </div>
            {post.image && post.imageCredit && (
              <div className="article-credit">
                <span>Cover image</span>
                <ImageCredit credit={post.imageCredit} />
              </div>
            )}
          </header>
          <div className="reading-layout content-width">
            <ArticleContents author={post.authors[0]} />
            <div className="reading-column">
              <BlogBody>
                <span id="article-text" className="article-start" aria-hidden="true" />
                <MDX components={getMDXComponents({ a: createRelativeLink(blogSource, page) })} />
              </BlogBody>
              <div className="article-ending">
                <p>Words by {post.authors.map((author) => author.name).join(', ') || site.name}.</p>
                <BackToWriting className="read-link">
                  Back to the notebook <span aria-hidden="true">↗</span>
                </BackToWriting>
              </div>
            </div>
          </div>
          <BlogPostNav newer={newer} older={older} className="next-reading content-width" aria-label="More writing" />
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
