'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import type { BlogAuthor, BlogImageCredit } from '../../lib/blog';
import type { BlogSite } from '../../lib/site';
import { cn } from '../../lib/cn';
import { contentWidth, fullStop } from '../../lib/styles';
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
  const heroRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const copy = copyRef.current;
    if (!hero || !copy) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let needsMeasure = true;
    let boundaries: { copy: number; cover: number } | undefined;

    function reset() {
      delete hero!.dataset.heroMotion;
      delete hero!.dataset.heroCopyHidden;
      boundaries = undefined;
    }

    function update() {
      frame = 0;
      if (motion.matches) {
        reset();
        return;
      }
      if (needsMeasure) {
        needsMeasure = false;
        // Measure the natural layout even when the visible layers are already fixed.
        delete hero!.dataset.heroMotion;
        const firstCard = document.querySelector('#writing article');
        const header = document.querySelector('[data-site-header]');
        if (!firstCard || !header) {
          reset();
          return;
        }
        const rect = hero!.getBoundingClientRect();
        const copyRect = copy!.getBoundingClientRect();
        const firstTop = firstCard.getBoundingClientRect().top + window.scrollY;
        const copyBottom = Math.max(
          ...Array.from(copy!.children, (child) => child.getBoundingClientRect().bottom + window.scrollY),
        );
        if (!rect.width || !rect.height || !Number.isFinite(copyBottom)) {
          reset();
          return;
        }
        // Keep all copy reachable when a short viewport cannot contain the fixed layer.
        if (copyBottom > window.innerHeight) {
          reset();
          return;
        }
        const coverEnd = Math.max(2, firstTop - header.getBoundingClientRect().bottom);
        // Let the copy linger for 50% more scroll distance, finishing before the cover.
        const copyEnd = Math.min(coverEnd - 1, Math.max(1, (firstTop - copyBottom) * 1.5));
        boundaries = {
          copy: copyEnd,
          cover: coverEnd,
        };
        hero!.style.setProperty('--hero-top', `${rect.top + window.scrollY}px`);
        hero!.style.setProperty('--hero-left', `${rect.left}px`);
        hero!.style.setProperty('--hero-width', `${rect.width}px`);
        hero!.style.setProperty('--hero-height', `${rect.height}px`);
        hero!.style.setProperty('--hero-copy-top', `${copyRect.top + window.scrollY}px`);
        hero!.style.setProperty('--hero-copy-left', `${copyRect.left}px`);
        hero!.style.setProperty('--hero-copy-width', `${copyRect.width}px`);
        hero!.style.setProperty('--hero-copy-height', `${copyRect.height}px`);
        hero!.dataset.heroMotion = 'true';
      }
      if (!boundaries) return;
      const opacity = (end: number) => {
        const progress = Math.min(1, Math.max(0, window.scrollY / end));
        return 1 - progress * progress * (3 - 2 * progress);
      };
      const copyOpacity = opacity(boundaries.copy);
      hero!.style.setProperty('--hero-copy-opacity', String(copyOpacity));
      hero!.style.setProperty('--hero-cover-opacity', String(opacity(boundaries.cover)));
      const copyHidden = String(copyOpacity === 0);
      if (hero!.dataset.heroCopyHidden !== copyHidden) hero!.dataset.heroCopyHidden = copyHidden;
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    function measure() {
      needsMeasure = true;
      schedule();
    }

    const observer = new ResizeObserver(measure);
    [
      hero,
      copy,
      ...copy.children,
      document.body,
      document.querySelector('#writing'),
      document.querySelector('[data-site-header]'),
    ]
      .filter((element): element is Element => element !== null)
      .forEach((element) => observer.observe(element));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    motion.addEventListener('change', measure);
    document.fonts.addEventListener('loadingdone', measure);
    measure();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      motion.removeEventListener('change', measure);
      document.fonts.removeEventListener('loadingdone', measure);
      reset();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      data-home-hero=""
      className={cn(
        'relative -mt-(--site-header-height) flex min-h-[calc(590px+var(--cover-overlap)+var(--site-header-height))] items-center overflow-hidden pt-(--site-header-height) pb-(--cover-overlap)',
        'max-lg:min-h-[calc(540px+var(--site-header-height))] max-sm:min-h-[calc(620px+var(--site-header-height))]',
        'home-hero z-0',
      )}
    >
      <div className="home-backdrop absolute inset-0">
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
      </div>
      <div className={cn(contentWidth, 'home-hero-copy-space relative z-1 [--page-width:1600px]')}>
        <div
          ref={copyRef}
          className={cn(
            'home-hero-copy',
            'relative grid w-full grid-cols-[185px_minmax(0,1fr)] items-center gap-12.5 pt-21.25 pb-23.75',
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
      </div>
      <ImageCredit
        credit={coverCredit}
        className="absolute right-9.5 bottom-[calc(20px+var(--cover-overlap))] z-2 max-w-[calc(100%-76px)] bg-[#121214e6] px-2.5 py-1.5 text-[11px] leading-[1.7] max-sm:right-5 max-sm:bottom-3.25 max-sm:max-w-[calc(100%-40px)] max-sm:text-[10px]"
      />
    </section>
  );
}
