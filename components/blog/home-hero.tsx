'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { BlogAuthor, BlogImageCredit } from '@/lib/blog';
import type { BlogSite } from '@/lib/site';
import { cn } from '@/lib/cn';
import { blogRoute } from '@/lib/shared';
import { fullStop } from '@/lib/styles';
import { Hero } from '@/components/blog/hero';

const heroBrandSize = 'block size-46.25 max-xl:size-38.75 max-lg:size-32.5 max-sm:size-33';

export function HomeHero({
  site,
  author,
  coverCredit,
  title = site.description,
}: {
  site: BlogSite;
  author?: BlogAuthor;
  coverCredit: BlogImageCredit;
  title?: string;
}) {
  return (
    <Hero
      data-home-hero=""
      image={site.cover.src}
      imageAlt={site.cover.alt}
      imageCredit={coverCredit}
      targetSelector="#writing article"
    >
      <div
        className={cn(
          'grid grid-cols-[185px_minmax(0,1fr)] items-center gap-12.5',
          'max-xl:grid-cols-[155px_minmax(0,1fr)] max-xl:gap-8.75',
          'max-lg:block',
        )}
      >
        <Link href={blogRoute} id="hero-brand" className={heroBrandSize} aria-label={`${site.name} home`}>
          <Image
            src={site.logo}
            alt=""
            width={185}
            height={185}
            preload
            className={cn(heroBrandSize, 'object-contain drop-shadow-[0_4px_20px_#0004]')}
          />
        </Link>
        <div className="@container min-w-0 max-lg:mt-7.25">
          <h1
            className={cn(
              'mt-5.25 mb-6 text-[clamp(32px,13.5cqi,79px)] leading-[1.04] font-[450] tracking-[-0.06em] text-balance wrap-anywhere',
              'max-lg:mt-0 max-sm:mb-5',
            )}
          >
            {title}
            <span className={fullStop}>.</span>
          </h1>
          {author?.bio && (
            <p className="max-w-142.5 text-[14px] leading-[1.9] text-[#d0ceca] max-lg:text-[13px] max-sm:max-w-82.5">
              {author.bio}
            </p>
          )}
          {author?.location && (
            <span className="mt-5.75 block text-[11px] text-[#aaa8a5] max-sm:mt-4.5 max-sm:text-[10px]">
              {author.location}
            </span>
          )}
        </div>
      </div>
    </Hero>
  );
}
