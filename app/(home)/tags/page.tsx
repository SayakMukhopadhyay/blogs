import type { Metadata } from 'next';
import { ContentShell } from '@/components/blog/content-shell';
import { TagDirectory, TagHeader } from '@/components/blog/tags';
import { getPosts, getTags } from '@/lib/blog';
import { getSiteOpenGraph } from '@/lib/site';
import { blogSource } from '@/lib/source';
import { fullStop } from '@/lib/styles';

export const metadata: Metadata = {
  title: 'Blog tags',
  description: 'Browse blog posts by tag.',
  openGraph: getSiteOpenGraph('/tags'),
};

export default function Page() {
  const posts = getPosts(blogSource.getPages());
  const tags = getTags(posts).sort((a, b) => {
    return a.name.localeCompare(b.name, 'en', { sensitivity: 'base' });
  });

  return (
    <ContentShell as="div" surface="opaque" className="pb-4">
      <TagHeader
        label="Browse by topic"
        title={
          <>
            Tags<span className={fullStop}>.</span>
          </>
        }
        description={`${tags.length} ${tags.length === 1 ? 'tag' : 'tags'} across ${posts.length} published ${posts.length === 1 ? 'article' : 'articles'}.`}
      />
      <TagDirectory tags={tags} />
    </ContentShell>
  );
}
