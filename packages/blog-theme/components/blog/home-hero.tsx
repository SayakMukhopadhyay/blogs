import Image from 'next/image';
import Link from 'next/link';
import type { BlogAuthor, BlogImageCredit } from '../../lib/blog';
import type { BlogSite } from '../../lib/site';
import { cn } from '../../lib/cn';
import { contentWidth, eyebrow, fullStop } from '../../lib/styles';
import { ImageCredit } from '../image-credit';

const heroBrandSize = 'block size-46.25 max-xl:size-38.75 max-lg:size-32.5 max-sm:size-33';

export function HomeHero({
  site,
  author,
  coverCredit,
}: {
  site: BlogSite;
  author?: BlogAuthor;
  coverCredit: BlogImageCredit;
}) {
  return (
    <section
      className={cn(
        'relative -mt-(--site-header-height) flex min-h-[calc(590px+var(--cover-overlap)+var(--site-header-height))] items-center overflow-hidden pt-(--site-header-height) pb-(--cover-overlap)',
        'max-lg:min-h-[calc(540px+var(--site-header-height))] max-sm:min-h-[calc(620px+var(--site-header-height))]',
        'home-hero',
      )}
    >
      <div className="absolute inset-y-0 right-0 left-(--cover-start) max-sm:left-0">
        <Image
          src={site.cover.src}
          alt={site.cover.alt}
          fill
          sizes="100vw"
          preload
          className="object-cover object-[56%_50%]"
        />
      </div>
      <div className="home-shade absolute inset-0" />
      <div
        className={cn(
          contentWidth,
          'relative z-1 grid grid-cols-[185px_minmax(0,1fr)] items-center gap-12.5 pt-21.25 pb-23.75 [--page-width:1600px]',
          'max-xl:grid-cols-[155px_minmax(0,1fr)] max-xl:gap-8.75',
          'max-lg:grid-cols-[130px_minmax(0,1fr)] max-lg:gap-7',
          'max-sm:block max-sm:pt-12.5',
        )}
      >
        <Link href="/" id="hero-brand" className={heroBrandSize} aria-label={`${site.name} home`}>
          <Image
            src={site.logo}
            alt=""
            width={185}
            height={185}
            preload
            className={cn(heroBrandSize, 'object-contain drop-shadow-[0_4px_20px_#0004]')}
          />
        </Link>
        <div className="max-sm:mt-7.25">
          <p className={cn(eyebrow, 'tracking-[0.16em] text-[#d7d5cf] max-sm:text-[8px] max-sm:leading-[1.8]')}>
            The personal blog of {author?.name ?? site.name}
          </p>
          <h1
            className={cn(
              'mt-5.25 mb-6 max-w-212.5 text-[clamp(50px,5.4vw,79px)] leading-[1.04] font-[450] tracking-[-0.06em] text-balance',
              'max-xl:text-[64px] max-lg:text-[52px]',
              'max-sm:mt-4.25 max-sm:mb-5 max-sm:text-[clamp(43px,12.5vw,68px)]',
            )}
          >
            {site.description}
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
      <ImageCredit
        credit={coverCredit}
        className="absolute right-9.5 bottom-[calc(20px+var(--cover-overlap))] z-2 max-w-[calc(100%-76px)] bg-[#121214e6] px-2.5 py-1.5 text-[11px] leading-[1.7] max-sm:right-5 max-sm:bottom-3.25 max-sm:max-w-[calc(100%-40px)] max-sm:text-[10px]"
      />
    </section>
  );
}
