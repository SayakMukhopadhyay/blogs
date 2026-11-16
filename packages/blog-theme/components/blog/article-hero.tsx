'use client';

import { type ReactNode, useRef } from 'react';
import type { BlogImageCredit } from '../../lib/blog';
import { cn } from '../../lib/cn';
import { contentWidth, heroFrame, heroImageCredit } from '../../lib/styles';
import { ImageCredit } from '../image-credit';
import { HeroBackdrop } from './hero-backdrop';
import { useHeroScroll } from './use-hero-scroll';

export function ArticleHero({
  image,
  imageAlt,
  imageCredit,
  children,
}: {
  image?: string;
  imageAlt?: string;
  imageCredit?: BlogImageCredit;
  children: ReactNode;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  useHeroScroll(heroRef, '[data-article-surface]', copyRef);

  if (!image) {
    return <header className={cn(contentWidth, '[--page-width:1600px] py-8 max-sm:py-6')}>{children}</header>;
  }

  return (
    <header ref={heroRef} data-article-hero="" className={cn(heroFrame, 'hero-cover print:mt-0!')}>
      <HeroBackdrop src={image} alt={imageAlt} />
      <div className={cn(contentWidth, 'hero-copy-space relative z-1 [--page-width:1600px]')}>
        <div ref={copyRef} className="hero-copy relative w-full pt-21.25 pb-23.75 max-sm:pt-12.5">
          {children}
        </div>
      </div>
      <ImageCredit credit={imageCredit} className={heroImageCredit} />
    </header>
  );
}
