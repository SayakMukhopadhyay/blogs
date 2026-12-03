import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getPosts } from '@/lib/blog';
import { blogRoute } from '@/lib/shared';
import { blogSite } from '@/lib/site';
import { blogSource } from '@/lib/source';
import { fullStop } from '@/lib/styles';

export const metadata: Metadata = {
  title: `Page not found | ${blogSite.name}`,
};

export default function NotFound() {
  const posts = getPosts(blogSource.getPages()).slice(0, 2);

  return (
    <div data-not-found-page="" className="flex flex-1 flex-col md:flex-row">
      <header className="flex min-w-0 flex-1 flex-col items-start justify-center px-(--not-found-gutter) py-[clamp(10px,2.5dvh,32px)] md:pr-8">
        <p className="text-xs font-medium tracking-[0.16em] text-fd-muted-foreground">404</p>
        <h1 className="mt-2 mb-3 text-[clamp(38px,5.5vw,68px)] leading-[1.04] font-[450] tracking-[-0.06em]">
          Page not found<span className={fullStop}>.</span>
        </h1>
        <p className="max-w-md text-sm leading-relaxed">The page may have moved, or the link is out of date.</p>
        <Link
          href={blogRoute}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-fd-primary px-4 text-sm font-medium text-fd-primary-foreground hover:bg-fd-foreground md:mt-6"
        >
          <ArrowLeft aria-hidden="true" className="size-4 shrink-0" />
          Back to homepage
        </Link>
      </header>

      {posts.length > 0 && (
        <section
          aria-labelledby="not-found-posts"
          className="min-w-0 px-(--not-found-gutter) py-2 md:w-[calc((100%+var(--not-found-gutter))/3)] md:shrink-0 md:self-center md:pl-6"
        >
          <h2 id="not-found-posts" className="mb-2 text-lg font-medium tracking-tight">
            Recent posts
          </h2>
          <ul className="divide-y divide-fd-border border-y border-fd-border">
            {posts.map((post) => {
              return (
                <li key={post.url}>
                  <Link
                    href={post.url}
                    className="flex min-h-11 items-center justify-between gap-4 py-2 text-sm hover:underline md:min-h-12"
                  >
                    <span className="min-w-0 wrap-anywhere">{post.title}</span>
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-fd-muted-foreground" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
