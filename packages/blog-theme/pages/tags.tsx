import type { Metadata } from 'next';
import { BlogBackLink, BlogHeader, BlogTagCards, BlogTitle } from '../components/blog';
import { getPosts, getTags } from '../lib/blog';
import type { BlogSource } from '../lib/source';

export const metadata: Metadata = {
  title: 'Blog tags',
  description: 'Browse blog posts by tag.',
};

export default function Page({ blogSource }: { blogSource: BlogSource }) {
  const tags = getTags(getPosts(blogSource.getPages()));

  return (
    <div className="mx-auto flex w-full max-w-(--fd-layout-width) flex-col gap-4 px-4 py-12">
      <BlogHeader>
        <BlogBackLink href="/" />
        <BlogTitle>All Tags</BlogTitle>
      </BlogHeader>
      <BlogTagCards tags={tags} />
    </div>
  );
}
