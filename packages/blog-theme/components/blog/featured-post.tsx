'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { BlogPost } from '../../lib/blog';
import { cn } from '../../lib/cn';
import { saveFeedPosition } from '../../lib/feed-state';
import { eyebrow, postMeta } from '../../lib/styles';
import { ImageCredit } from '../image-credit';
import { BlogDate } from './index';

export function FeaturedPost({ post, className }: { post: BlogPost; className?: string }) {
  const pathname = usePathname();

  return (
    <article
      aria-label="Featured"
      className={cn(
        'grid min-h-95 border border-[#414145] bg-[#19191c] max-sm:flex max-sm:min-h-0 max-sm:flex-col',
        post.image ? 'grid-cols-2' : 'grid-cols-1',
        className,
      )}
      onClickCapture={(event) => {
        if (!(event.target instanceof Element) || !event.target.closest('a')) return;
        saveFeedPosition(`umbra:feed:${pathname}`);
      }}
    >
      {post.image && (
        <div className="relative col-start-2 row-start-1 min-h-95 min-w-0 overflow-hidden bg-[#242427] max-sm:aspect-8/5 max-sm:min-h-0">
          <Link
            href={post.url}
            aria-label={`Read ${post.title}`}
            className="group/image absolute inset-0 block focus-visible:outline-offset-[-4px]"
          >
            <Image
              src={post.image}
              alt={post.imageAlt ?? ''}
              fill
              sizes="(width < 40rem) 100vw, min(800px, 50vw)"
              loading="eager"
              className="object-cover transition-transform duration-250 ease-[ease] group-hover/image:scale-102"
            />
          </Link>
          <ImageCredit
            credit={post.imageCredit}
            className="absolute right-3.5 bottom-3 z-2 max-w-[calc(100%-28px)] bg-[#121214d9] px-1.75 py-1 text-[9px] leading-[1.7] max-sm:right-2 max-sm:bottom-2 max-sm:max-w-[calc(100%-16px)] max-sm:px-1.25 max-sm:py-0.75"
          />
        </div>
      )}
      <div className="col-start-1 row-start-1 flex min-w-0 flex-col items-start justify-center px-9.5 py-8.5 max-xl:p-8 max-lg:p-6.25 max-sm:px-5.75 max-sm:pt-6.75 max-sm:pb-7.5">
        <p className="flex items-center gap-2.5 text-[9px] leading-[1.6] font-[600] tracking-[0.15em] text-[#ded9cf] uppercase">
          <span aria-hidden="true" className="h-px w-6 bg-[#a29b8c]" />
          Featured
        </p>
        <p
          className={cn(
            eyebrow,
            'mt-4 mb-3.75 text-[#c7c2b8] wrap-anywhere max-sm:mt-3.5 max-sm:mb-3.25 max-sm:text-[8px]',
          )}
        >
          {post.tags.length ? post.tags.map((tag) => tag.name).join(' · ') : 'From the notebook'}
        </p>
        <h2 className="text-[44px] leading-[1.08] font-[450] tracking-[-0.048em] text-balance wrap-anywhere max-xl:text-[38px] max-lg:text-[32px] max-sm:leading-[1.12]">
          <Link href={post.url} className="hover:underline">
            {post.title}
          </Link>
        </h2>
        {post.description && (
          <p className="my-4.5 max-w-130 text-[13px] leading-[1.85] text-[#bdbab3] max-sm:my-4.25">
            {post.description}
          </p>
        )}
        {(post.date || post.authors.length > 0) && (
          <div className={cn(postMeta, 'mt-5 [&>span:first-child]:before:content-none max-sm:mt-4 max-sm:text-[10px]')}>
            {post.date && <BlogDate date={post.date} />}
            {post.authors.map((author) => (
              <span key={author.name}>{author.name}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
