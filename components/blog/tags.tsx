import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';
import { Fragment, type ReactNode } from 'react';
import type { BlogTag } from '@/lib/blog';
import { cn } from '@/lib/cn';
import { eyebrow } from '@/lib/styles';

export function PostTags({ tags, className }: { tags: BlogTag[]; className?: string }) {
  return (
    <p className={cn(eyebrow, 'text-[#c7c2b8] wrap-anywhere', className)}>
      {tags.length > 0
        ? tags.map((tag, index) => {
            return (
              <Fragment key={tag.slug}>
                {index > 0 && <span aria-hidden="true">{' · '}</span>}
                <Link href={tag.url} className="hover:underline">
                  {tag.name}
                </Link>
              </Fragment>
            );
          })
        : 'From the notebook'}
    </p>
  );
}

export function TagHeader({ label, title, description }: { label: ReactNode; title: ReactNode; description: string }) {
  return (
    <header className="border-b border-fd-border py-16 max-sm:py-10">
      <div className="min-w-0">
        <p className={eyebrow}>{label}</p>
        <h1 className="mt-5 text-[clamp(42px,5vw,72px)] leading-[1.08] font-[450] tracking-[-0.055em] wrap-anywhere max-sm:mt-4">
          {title}
        </h1>
        <p className="mt-6 max-w-170 text-[15px] leading-[1.85] text-fd-muted-foreground max-sm:mt-5 max-sm:text-[13px]">
          {description}
        </p>
      </div>
    </header>
  );
}

export function TagDirectory({ tags }: { tags: (BlogTag & { count: number })[] }) {
  if (tags.length === 0) {
    return <p className="py-10 text-fd-muted-foreground">No tags yet.</p>;
  }

  return (
    <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-x-12 p-0 max-lg:gap-x-8">
      {tags.map((tag) => {
        const countLabel = `${tag.count} ${tag.count === 1 ? 'article' : 'articles'}`;

        return (
          <li key={tag.slug} className="min-w-0">
            <Link
              href={tag.url}
              aria-label={`${tag.name}, ${countLabel}`}
              className="group flex h-full min-w-0 items-center gap-4 border-b border-fd-border py-7 max-sm:py-6"
            >
              <h2 className="min-w-0 flex-1 text-[clamp(25px,2.2vw,36px)] leading-[1.2] font-[450] tracking-[-0.035em] wrap-anywhere group-hover:underline">
                {tag.name}
              </h2>
              <span className="inline-flex shrink-0 items-center gap-3 text-[11px] leading-[1.7] text-fd-muted-foreground">
                <span>{countLabel}</span>
                <ArrowRightIcon
                  className="size-4 shrink-0 transition-colors group-hover:text-fd-foreground"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
