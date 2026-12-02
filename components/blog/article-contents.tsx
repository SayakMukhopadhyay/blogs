'use client';

import { TOCScrollArea, useActiveAnchor, useTOCItems } from 'fumadocs-ui/components/toc';
import { TOCItem, TOCItems } from 'fumadocs-ui/components/toc/default';
import { TOCPopover } from 'fumadocs-ui/layouts/spacious/page/slots/toc';
import { TextIcon } from 'lucide-react';

export function ArticleContents() {
  const items = useTOCItems();
  const active = useActiveAnchor();

  return (
    <aside className="col-start-3 row-start-1 min-w-0 max-md:hidden print:hidden" aria-label="Entry contents">
      <div className="sticky top-[calc(var(--site-header-height)+24px)] flex max-h-[calc(100svh-var(--site-header-height)-44px)] min-h-0 flex-col pt-1.75 pr-3.75 pb-4.5 max-lg:pr-2">
        <p className="flex shrink-0 items-center gap-1.5 py-3.5 text-start text-sm text-fd-muted-foreground">
          <TextIcon className="size-4" aria-hidden="true" />
          On this page
        </p>
        <div className="flex min-h-0 flex-col">
          <TOCScrollArea role="navigation" aria-label="On this page">
            <TOCItems>
              {items.map((item) => {
                return (
                  <TOCItem
                    key={item.url}
                    item={item}
                    aria-current={active === item.url.slice(1) ? 'location' : undefined}
                  />
                );
              })}
            </TOCItems>
          </TOCScrollArea>
        </div>
      </div>
    </aside>
  );
}

export function ArticleContentsPopover() {
  return (
    <TOCPopover
      style="normal"
      container={{
        id: 'article-toc-popover',
        role: 'navigation',
        'aria-label': 'On this page',
        className:
          'sticky top-(--site-header-height) z-30 h-10 md:hidden print:hidden [&>header]:absolute [&>header]:inset-x-0 [&>header]:top-0 [&>header]:border-b [&>header]:border-white/10 [&>header]:bg-[#121214f5] [&>header]:backdrop-blur-xl [&>header]:backdrop-saturate-150 supports-backdrop-filter:[&>header]:bg-[#121214b8]',
      }}
      trigger={{
        'aria-label': 'On this page',
        className:
          'px-5 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-[-4px] focus-visible:outline-fd-primary',
      }}
    />
  );
}
