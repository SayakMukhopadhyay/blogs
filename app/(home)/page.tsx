import type { Metadata } from 'next';
import { getFeaturedPost, getPosts } from '@/lib/blog';
import { blogSource } from '@/lib/source';
import { blogAuthors, blogSite, getSiteOpenGraph, siteCoverCredit } from '@/lib/site';
import { blogRoute } from '@/lib/shared';
import { HomeHero } from '@/components/blog/home-hero';
import { BlogFeed } from '@/components/blog/feed';
import { ContentShell } from '@/components/blog/content-shell';
import { FeaturedPost } from '@/components/blog/featured-post';
import { ScrollControl } from '@/components/scroll-control';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Browse the latest blog posts.',
  openGraph: getSiteOpenGraph(blogRoute),
};

export default function Page() {
  const posts = getPosts(blogSource.getPages(), blogAuthors);
  const featured = getFeaturedPost(posts);
  const feedPosts = featured
    ? posts.filter((post) => {
        return post !== featured;
      })
    : posts;
  const author = Object.values(blogAuthors)[0];

  return (
    <>
      <HomeHero site={blogSite} author={author} coverCredit={siteCoverCredit} />
      <ContentShell id="writing" aria-label="Writing" overlap className="pt-7 max-sm:pt-6.25">
        {featured && <FeaturedPost post={featured} className={feedPosts.length ? 'mb-12 max-sm:mb-8' : undefined} />}
        <BlogFeed posts={feedPosts} />
      </ContentShell>
      <ScrollControl target="writing" label="Scroll to writing" />
    </>
  );
}
