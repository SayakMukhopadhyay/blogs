import type { Metadata } from 'next';
import { type BlogAuthor, type BlogImageCredit, getPosts } from '../lib/blog';
import type { BlogSource } from '../lib/source';
import type { BlogSite } from '../lib/site';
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
      <section className="writing content-width" id="writing" aria-labelledby="writing-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Words from here</p>
            <h2 id="writing-heading">
              {posts.length === 1 ? 'The first entry' : 'From the notebook'}
              <span className="full-stop">.</span>
            </h2>
          </div>
          <span>
            {posts.length} published {posts.length === 1 ? 'entry' : 'entries'}
          </span>
        </div>
        <BlogFeed posts={posts} />
      </section>
      <section className="author content-width" id="author" aria-labelledby="author-heading">
        <div>
          <p className="eyebrow">Behind these pages</p>
          <h2 id="author-heading">{author?.name ?? site.name}</h2>
        </div>
        <div>
          <p>{author?.bio ?? site.description}</p>
          {author?.location && <span>{author.location}</span>}
          {author?.url && (
            <a href={author.url} className="read-link">
              More about the author <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </section>
      <ScrollControl target="writing" label="Scroll to writing" />
    </>
  );
}
