import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogBackLink, BlogCards, BlogHeader, BlogTitle } from '../components/blog';
import { type BlogAuthor, getPosts, getTagPosts, getTags } from '../lib/blog';
import type { BlogSource } from '../lib/source';

type Props = {
  params: Promise<{ tag: string }>;
};

export default async function Page({
  params,
  blogSource,
  blogAuthors,
}: Props & { blogSource: BlogSource; blogAuthors: Record<string, BlogAuthor> }) {
  const { tag } = await params;
  const result = getTagPosts(getPosts(blogSource.getPages(), blogAuthors), tag);
  if (!result) notFound();

  return (
    <div className="mx-auto flex w-full max-w-(--fd-layout-width) flex-col gap-4 px-4 py-12">
      <BlogHeader>
        <BlogBackLink href="/tags">All Tags</BlogBackLink>
        <BlogTitle>{result.tag.name}</BlogTitle>
      </BlogHeader>
      <BlogCards posts={result.posts} />
    </div>
  );
}

export function generateStaticParams(blogSource: BlogSource) {
  return getTags(getPosts(blogSource.getPages())).map((tag) => ({ tag: tag.slug }));
}

export async function generateMetadata(props: Props, blogSource: BlogSource): Promise<Metadata> {
  const { tag } = await props.params;
  const result = getTagPosts(getPosts(blogSource.getPages()), tag);
  if (!result) notFound();

  return {
    title: result.tag.name,
    description: `Blog posts tagged ${result.tag.name}.`,
  };
}
