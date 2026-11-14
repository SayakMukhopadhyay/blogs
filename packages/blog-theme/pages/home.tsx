import type { Metadata } from 'next';
import Link from 'next/link';
import { BlogCards, BlogDescription, BlogHeader, BlogTitle } from '../components/blog';
import { type BlogAuthor, getPosts } from '../lib/blog';
import type { BlogSource } from '../lib/source';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Browse the latest blog posts.',
};

interface HomePageProps {
  blogSource: BlogSource;
  blogAuthors: Record<string, BlogAuthor>;
}

export default function Page({ blogSource, blogAuthors }: HomePageProps) {
  const posts = getPosts(blogSource.getPages(), blogAuthors);

  return (
    <div className="mx-auto flex w-full max-w-(--fd-layout-width) flex-col gap-4 px-4 py-12">
      <BlogHeader>
        <BlogTitle>Blog</BlogTitle>
        <BlogDescription>Browse the latest blog posts.</BlogDescription>
        <Link href="/tags" className="text-sm text-fd-primary hover:underline">
          Browse tags
        </Link>
      </BlogHeader>
      <BlogCards posts={posts} />
    </div>
  );
}
