'use client';

import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import type { BlogPost } from '../../lib/blog';
import { readFeedCount, subscribeFeed, writeFeedCount } from '../../lib/feed-state';
import { PostRow } from './post-row';

export function BlogFeed({ posts }: { posts: BlogPost[] }) {
  const pathname = usePathname();
  const key = `umbra:feed:${pathname}`;
  const count = useSyncExternalStore(
    subscribeFeed,
    useCallback(() => readFeedCount(key, posts.length), [key, posts.length]),
    () => posts.length,
  );
  const feedRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLButtonElement>(null);
  const sentinelRef = useRef<HTMLSpanElement>(null);
  const remaining = posts.length - count;

  useEffect(() => {
    let frame = 0;
    try {
      const value = sessionStorage.getItem(`${key}:position`);
      if (value && !window.location.hash) {
        const position = Number(value);
        if (Number.isFinite(position) && position >= 0)
          frame = requestAnimationFrame(() => window.scrollTo({ top: position, behavior: 'instant' }));
      }
    } catch {
      /* Returning to the feed also works with native history restoration. */
    }
    return () => cancelAnimationFrame(frame);
  }, [key]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !remaining || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        // Keep the author anchor stationary when it was requested explicitly.
        if (window.location.hash === '#author') return;
        if (entries.some((entry) => entry.isIntersecting) && document.activeElement !== moreRef.current) {
          writeFeedCount(key, Math.min(posts.length, count + 3));
        }
      },
      { rootMargin: '240px 0px' },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [count, key, posts.length, remaining]);

  function reveal() {
    writeFeedCount(key, Math.min(posts.length, count + 3));
    requestAnimationFrame(() => feedRef.current?.querySelectorAll<HTMLElement>('h3 a')[count]?.focus());
  }

  return (
    <>
      <div
        ref={feedRef}
        id="feed"
        className="flex flex-col gap-0"
        data-shown={count}
        data-total={posts.length}
        onClickCapture={(event) => {
          if (!(event.target instanceof Element) || !event.target.closest('a')) return;
          try {
            sessionStorage.setItem(`${key}:position`, String(window.scrollY));
          } catch {
            /* Optional restoration. */
          }
        }}
      >
        {posts.map((post, index) => (
          <PostRow key={post.url} post={post} index={index} hidden={index >= count} />
        ))}
      </div>
      <div className="relative flex items-center justify-between gap-5 border-t border-fd-border pt-7.5 pb-5 max-sm:flex-col max-sm:items-start max-sm:pt-6.25">
        <p
          className="text-[12px] leading-[1.8] text-fd-muted-foreground"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {remaining
            ? `Showing ${count} of ${posts.length} entries.`
            : `You’ve reached the end · ${posts.length} ${posts.length === 1 ? 'entry' : 'entries'}.`}
        </p>
        <button
          ref={moreRef}
          type="button"
          onClick={reveal}
          aria-controls="feed"
          hidden={!remaining}
          className="min-h-11 cursor-pointer rounded-[25px] border border-[#6f6d69] px-5 py-2.5 text-[12px] hover:bg-[#e0dcd3] hover:text-[#171719] [[hidden]]:hidden"
        >
          Show {Math.min(3, remaining)} more {Math.min(3, remaining) === 1 ? 'entry' : 'entries'}
        </button>
        <span
          ref={sentinelRef}
          className="pointer-events-none absolute bottom-0 left-0 size-px"
          aria-hidden="true"
          hidden={!remaining}
        />
      </div>
    </>
  );
}
