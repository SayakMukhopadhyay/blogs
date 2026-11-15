import type { Metadata } from 'next';
import { type BlogAuthor, type BlogImageCredit, getPosts } from '../lib/blog';
import type { BlogSource } from '../lib/source';
import type { BlogSite } from '../lib/site';
import { cn } from '../lib/cn';
import { contentWidth } from '../lib/styles';
import { HomeHero } from '../components/blog/home-hero';
import { BlogFeed } from '../components/blog/feed';
import { ScrollControl } from '../components/scroll-control';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Browse the latest blog posts.',
};

interface HomePageProps {
  blogSource: BlogSource;
  blogAuthors: Record<string, BlogAuthor>;
  site: BlogSite;
  coverCredit: BlogImageCredit;
}

export default function Page({ blogSource, blogAuthors, site, coverCredit }: HomePageProps) {
  const posts = getPosts(blogSource.getPages(), blogAuthors);
  const author = Object.values(blogAuthors)[0];

  return (
    <>
      <HomeHero site={site} author={author} coverCredit={coverCredit} />
      <section
        className={cn(
          contentWidth,
          'relative mt-[calc(-590px*(91.5/83-1))] pt-7 [--page-width:1600px]',
          'max-lg:mt-0 max-sm:pt-6.25',
        )}
        id="writing"
        aria-label="Writing"
      >
        <BlogFeed posts={posts} />
      </section>
      <ScrollControl target="writing" label="Scroll to writing" />
    </>
  );
}
