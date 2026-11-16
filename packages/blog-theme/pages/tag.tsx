import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeftIcon } from 'lucide-react';
import { ContentShell } from '../components/blog/content-shell';
import { PostRow } from '../components/blog/post-row';
import { TagHeader } from '../components/blog/tags';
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
    <ContentShell as="div" surface="opaque" className="pb-4">
      <TagHeader
        label={
          <Link
            href="/tags"
            className="inline-flex min-h-11 items-center gap-2 text-[12px] font-normal tracking-normal text-fd-muted-foreground normal-case hover:text-fd-foreground"
          >
            <ArrowLeftIcon className="size-3.5" aria-hidden="true" />
            All tags
          </Link>
        }
        title={result.tag.name}
        description={`${result.posts.length} ${result.posts.length === 1 ? 'article' : 'articles'}`}
      />
      <div className="mt-10 flex flex-col gap-0 max-sm:mt-7">
        {result.posts.map((post, index) => (
          <PostRow key={post.url} post={post} index={index} />
        ))}
      </div>
    </ContentShell>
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
