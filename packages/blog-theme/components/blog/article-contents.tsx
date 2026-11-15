'use client';

import { TOCItem, useActiveAnchor } from 'fumadocs-core/toc';
import { useEffect, useRef } from 'react';
import { useTOCItems } from '../toc';
import type { BlogAuthor } from '../../lib/blog';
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
    <aside className="article-contents" aria-label="Entry notes and contents">
      <div ref={paneRef} className="contents-inner">
        {author && <p className="eyebrow">{author.name}</p>}
        {author?.bio && <p className="contents-description">{author.bio}</p>}
        <details className="contents" open>
          <summary>
            In this entry <span aria-hidden="true">↘</span>
          </summary>
          <nav aria-label="On this page">
            <ol>
              {items.map((item) => (
                <li key={item.url}>
                  <TOCItem
                    href={item.url}
                    autoScroll={false}
                    aria-current={active === item.url.slice(1) ? 'location' : undefined}
                    style={{ paddingInlineStart: 11 + Math.max(0, item.depth - 2) * 12 }}
                  >
                    {item.title}
                  </TOCItem>
                </li>
              ))}
            </ol>
          </nav>
        </details>
        <BackToWriting className="back-link contents-back">All writing</BackToWriting>
        <SharePost />
      </div>
    </aside>
  );
}
