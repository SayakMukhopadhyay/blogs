import Image from 'next/image';
import Link from 'next/link';
import type { BlogPost } from '@/lib/blog';
import { cn } from '@/lib/cn';
import { postImageCredit, postMeta } from '@/lib/styles';
import { ImageCredit } from '@/components/image-credit';
import { BlogDate, BlogTitleText } from '@/components/blog/index';
import { PostTags } from '@/components/blog/tags';

export function PostRow({ post, index, hidden }: { post: BlogPost; index: number; hidden?: boolean }) {
  return (
    <article
      className="group/post grid min-h-90 grid-cols-2 items-stretch [[hidden]]:hidden max-sm:flex max-sm:min-h-0 max-sm:flex-col"
      hidden={hidden}
      id={`entry-${post.url.replaceAll('/', '')}`}
    >
      {post.image && (
        <div
          className={cn(
            'relative col-start-1 row-start-1 min-w-0 overflow-hidden bg-[#242427]',
            'group-even/post:col-start-2 max-sm:aspect-8/5',
          )}
        >
          <Link
            href={post.url}
            aria-label={`Read ${post.title}`}
            className={cn(
              'group/image absolute inset-0 block [--fade-direction:90deg] focus-visible:outline-offset-[-4px]',
              "after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(var(--fade-direction),var(--color-fd-background),transparent_25%)] after:content-['']",
              'group-even/post:[--fade-direction:270deg]',
            )}
          >
            <Image
              src={post.image}
              alt={post.imageAlt ?? ''}
              fill
              sizes="(width < 40rem) 100vw, min(800px, 50vw)"
              loading={index === 0 ? 'eager' : 'lazy'}
              className="object-cover transition-transform duration-250 ease-[ease] group-hover/image:scale-102"
            />
          </Link>
          <ImageCredit credit={post.imageCredit} className={postImageCredit} />
        </div>
      )}
      <div
        className={cn(
          'row-start-1 flex min-w-0 flex-col items-start justify-center px-[clamp(28px,3vw,52px)] py-9',
          'max-lg:p-7 max-sm:px-5 max-sm:pt-6 max-sm:pb-7.5',
          post.image ? 'col-start-2 group-even/post:col-start-1' : 'col-span-full',
        )}
      >
        <PostTags tags={post.tags} />
        <h2 className="mt-4.25 text-[clamp(29px,2.7vw,40px)] leading-[1.12] font-[450] tracking-[-0.045em] wrap-anywhere max-lg:text-[29px] max-sm:mt-3.25 max-sm:text-[31px]">
          <Link href={post.url} className="hover:underline">
            <BlogTitleText title={post.title} />
          </Link>
        </h2>
        {post.description && (
          <p className="my-5 max-w-140 text-[13px] leading-[1.85] text-fd-muted-foreground max-lg:text-[12px] max-lg:my-3.75 max-sm:text-[13px]">
            {post.description}
          </p>
        )}
        <div className={postMeta}>
          {post.authors.map((author) => {
            return (
              <span key={author.name} className="inline-flex max-w-full items-center gap-2.25">
                {author.image && (
                  <Image
                    src={author.image}
                    alt=""
                    width={24}
                    height={24}
                    className="size-6 shrink-0 rounded-full object-cover"
                  />
                )}
                <span className="min-w-0 wrap-anywhere">{author.name}</span>
              </span>
            );
          })}
          {post.date && <BlogDate date={post.date} />}
        </div>
      </div>
    </article>
  );
}
