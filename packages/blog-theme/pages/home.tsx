import type { Metadata } from 'next';
import { type BlogAuthor, type BlogImageCredit, getPosts } from '../lib/blog';
import type { BlogSource } from '../lib/source';
import type { BlogSite } from '../lib/site';
import { cn } from '../lib/cn';
import { contentWidth, eyebrow, fullStop, readLink } from '../lib/styles';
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
        aria-labelledby="writing-heading"
      >
        <div className="flex items-end justify-between gap-7.5 pb-7.5 max-sm:gap-5 max-sm:pb-6.25">
          <div>
            <p className={cn(eyebrow, 'mb-3.25 text-fd-muted-foreground')}>Words from here</p>
            <h2
              id="writing-heading"
              className="text-[36px] leading-[1.15] font-[450] tracking-[-0.045em] max-sm:text-[30px]"
            >
              {posts.length === 1 ? 'The first entry' : 'From the notebook'}
              <span className={fullStop}>.</span>
            </h2>
          </div>
          <span className="text-[10px] tracking-[0.08em] text-fd-muted-foreground uppercase max-sm:max-w-21.25 max-sm:text-right max-sm:text-[9px] max-sm:leading-[1.8]">
            {posts.length} published {posts.length === 1 ? 'entry' : 'entries'}
          </span>
        </div>
        <BlogFeed posts={posts} />
      </section>
      <section
        className={cn(
          contentWidth,
          'mt-13.75 grid grid-cols-[1fr_1fr] gap-20 border-t border-fd-border py-11.25',
          'max-sm:mt-8.75 max-sm:grid-cols-1 max-sm:gap-6 max-sm:py-7.5',
        )}
        id="author"
        aria-labelledby="author-heading"
      >
        <div>
          <p className={cn(eyebrow, 'text-fd-muted-foreground')}>Behind these pages</p>
          <h2
            id="author-heading"
            className="mt-3.5 text-[31px] leading-[1.2] font-[450] tracking-[-0.04em] max-sm:text-[29px]"
          >
            {author?.name ?? site.name}
          </h2>
        </div>
        <div>
          <p className="text-[17px] leading-[1.8] max-sm:text-[16px]">{author?.bio ?? site.description}</p>
          {author?.location && (
            <span className="mt-4.5 block text-[11px] leading-[1.8] text-fd-muted-foreground">{author.location}</span>
          )}
          {author?.url && (
            <a href={author.url} className={readLink}>
              More about the author <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </section>
      <ScrollControl target="writing" label="Scroll to writing" />
    </>
  );
}
