import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import {
  BlogAuthors,
  BlogBackLink,
  BlogBody,
  BlogDate,
  BlogDescription,
  BlogHeader,
  BlogPage,
  BlogPostNav,
  BlogTags,
  BlogTitle,
} from '../components/blog';
import { getMDXComponents } from '../components/mdx';
import { type BlogAuthor, findPost, getPosts } from '../lib/blog';
import type { BlogSource } from '../lib/source';

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function Page({
  params,
  blogSource,
  blogAuthors,
}: Props & { blogSource: BlogSource; blogAuthors: Record<string, BlogAuthor> }) {
  const { slug } = await params;
  const page = blogSource.getPage([slug]);
  const found = page && findPost(getPosts(blogSource.getPages(), blogAuthors), page.url);
  if (!page || !found) notFound();

  const { post, newer, older } = found;
  const MDX = page.data.body;

  return (
    <BlogPage toc={page.data.toc}>
      <BlogHeader>
        <BlogBackLink href="/" />
        <BlogTitle>{post.title}</BlogTitle>
        <BlogDescription>{post.description}</BlogDescription>
        <BlogAuthors authors={post.authors} />
        <BlogTags tags={post.tags} />
        {post.date && <BlogDate date={post.date} />}
      </BlogHeader>
      <BlogBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(blogSource, page) })} />
      </BlogBody>
      <BlogPostNav newer={newer} older={older} />
    </BlogPage>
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
