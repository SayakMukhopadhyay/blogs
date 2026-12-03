import type { ReactNode } from 'react';
import { Lightbox } from 'fumadocs-ui/components/image-zoom';
import { cn } from '@/lib/cn';
import { BlogBody } from '@/components/blog/index';

export function ReadingLayout({
  children,
  leftSidebar,
  rightSidebar,
}: {
  children: ReactNode;
  leftSidebar?: ReactNode;
  rightSidebar?: ReactNode;
}) {
  return (
    <div
      className={cn(
        // Fumadocs uses a 900 px article box with two px-8 gutters at wide desktop sizes.
        '[--reading-prose-width:calc(900px_-_--spacing(16))]',
        'grid grid-cols-[var(--reading-sidebar-width)_minmax(0,var(--reading-prose-width))_var(--reading-sidebar-width)] gap-15 md:justify-center',
        '[--reading-sidebar-width:190px] max-xl:[--reading-sidebar-width:170px] max-xl:gap-8.75',
        'max-lg:[--reading-sidebar-width:150px] max-lg:gap-6.25 max-md:flex max-md:flex-col max-md:gap-0 print:block!',
      )}
    >
      {leftSidebar}
      {rightSidebar}
      <div className="col-start-2 row-start-1 min-w-0 text-[#d0ceca]">
        <Lightbox>
          <BlogBody className="mx-auto w-full max-w-(--reading-prose-width) text-[16px] leading-[1.9] prose-p:text-justify prose-li:text-justify prose-headings:text-start [&_.not-prose]:text-start [&_img]:mx-auto [&_img]:h-auto [&_img]:max-w-full [&_img]:object-contain [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:text-start [&_:where(p,li,a)]:wrap-anywhere">
            {children}
          </BlogBody>
        </Lightbox>
      </div>
    </div>
  );
}
