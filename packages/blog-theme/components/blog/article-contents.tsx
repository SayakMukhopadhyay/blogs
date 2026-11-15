'use client';

import { TOCItem, useActiveAnchor } from 'fumadocs-core/toc';
import { useEffect, useRef } from 'react';
import { useTOCItems } from '../toc';
import type { BlogAuthor } from '../../lib/blog';
import { cn } from '../../lib/cn';
import { backLink, eyebrow } from '../../lib/styles';
import { BackToWriting } from './back-to-writing';
import { SharePost } from './share';

export function ArticleContents({ author }: { author?: BlogAuthor }) {
  const items = useTOCItems();
  const active = useActiveAnchor();
  const paneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pane = paneRef.current;
    const current = pane?.querySelector<HTMLElement>('[data-active="true"]');
    if (!pane || !current || pane.scrollHeight <= pane.clientHeight) return;
    const bounds = pane.getBoundingClientRect();
    const entry = current.getBoundingClientRect();
    if (entry.top < bounds.top + 16) pane.scrollTop -= bounds.top + 16 - entry.top;
    else if (entry.bottom > bounds.bottom - 16) pane.scrollTop += entry.bottom - bounds.bottom + 16;
  }, [active]);

  return (
    <aside className="min-w-0 print:hidden" aria-label="Entry notes and contents">
      <div
        ref={paneRef}
        className="sticky top-[calc(var(--site-header-height)+24px)] max-h-[calc(100svh-var(--site-header-height)-44px)] overflow-y-auto pt-1.75 pr-3.75 pb-4.5 [scrollbar-color:#74716b_transparent] scrollbar-thin scroll-py-3.5 max-lg:pr-2 max-md:static max-md:max-h-none max-md:overflow-visible max-md:p-0"
      >
        {author && <p className={cn(eyebrow, 'tracking-[0.07em] max-md:hidden')}>{author.name}</p>}
        {author?.bio && (
          <p className="mt-3 text-[12px] leading-[1.85] text-fd-muted-foreground max-md:hidden">{author.bio}</p>
        )}
        <details className="contents text-[12px]" open>
          <summary className="flex cursor-pointer list-none justify-between gap-5 pt-3.75 pb-2.5 text-[11px] text-[#d3cfc5] max-md:py-3.5 [&::-webkit-details-marker]:hidden">
            In this entry <span aria-hidden="true">↘</span>
          </summary>
          <nav aria-label="On this page">
            <ol className="mt-1.25 mb-5 list-none p-0">
              {items.map((item) => (
                <li key={item.url} className="my-1">
                  <TOCItem
                    href={item.url}
                    autoScroll={false}
                    aria-current={active === item.url.slice(1) ? 'location' : undefined}
                    className="block border-l-2 border-transparent py-1.75 pr-2 pl-2.75 leading-[1.7] wrap-anywhere text-[#a9a7a2] data-[active=true]:border-l-[#d5cbbb] data-[active=true]:bg-[#242426] data-[active=true]:font-semibold data-[active=true]:text-[#f5f1e8]"
                    style={{ paddingInlineStart: 11 + Math.max(0, item.depth - 2) * 12 }}
                  >
                    {item.title}
                  </TOCItem>
                </li>
              ))}
            </ol>
          </nav>
        </details>
        <BackToWriting className={cn(backLink, 'mt-2 inline-block max-md:hidden')}>All writing</BackToWriting>
        <SharePost />
      </div>
    </aside>
  );
}
