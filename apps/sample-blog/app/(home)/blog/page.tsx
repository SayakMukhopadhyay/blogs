import { BlogCards } from '@/components/blog';
import { getPosts } from '@/lib/blog';
import { blogAuthors, blogSource } from '@/lib/source';

export default function Page() {
  const posts = getPosts(blogSource.getPages(), blogAuthors);

  return (
    <div className="mx-auto w-full max-w-(--fd-layout-width) px-4 py-12">
      <BlogCards posts={posts} />
    </div>
  );
}
