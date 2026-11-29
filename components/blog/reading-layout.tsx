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
        'grid grid-cols-[190px_minmax(0,1fr)_190px] gap-15',
        'max-xl:grid-cols-[170px_minmax(0,1fr)_170px] max-xl:gap-8.75 max-lg:grid-cols-[150px_minmax(0,1fr)_150px] max-lg:gap-6.25 max-md:flex max-md:flex-col max-md:gap-0 print:block!',
      )}
    >
      {leftSidebar}
      {rightSidebar}
      <div className="col-start-2 row-start-1 min-w-0 text-[#d0ceca]">
        <Lightbox>
          <BlogBody className="text-[16px] leading-[1.9] prose-p:text-justify prose-li:text-justify prose-headings:text-start [&_.not-prose]:text-start [&_img]:mx-auto [&_img]:h-auto [&_img]:max-w-full [&_img]:object-contain [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:text-start [&_:where(p,li,a)]:wrap-anywhere">
            {children}
          </BlogBody>
        </Lightbox>
      </div>
    </div>
  );
}
