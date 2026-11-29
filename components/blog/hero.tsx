'use client';

import { type ComponentPropsWithoutRef, useRef } from 'react';
import type { BlogImageCredit } from '@/lib/blog';
import { cn } from '@/lib/cn';
import { wideContentWidth, heroCopyColumn, heroFrame, heroImageCredit } from '@/lib/styles';
import { ImageCredit } from '@/components/image-credit';
import { HeroBackdrop } from '@/components/blog/hero-backdrop';
import { useHeroScroll } from '@/components/blog/use-hero-scroll';

type HeroProps = Omit<ComponentPropsWithoutRef<'section'>, 'className'> & {
  as?: 'section' | 'header';
  image: string;
  imageAlt?: string;
  imageCredit?: BlogImageCredit;
  targetSelector: string;
};

export function Hero({
  as: Root = 'section',
  image,
  imageAlt,
  imageCredit,
  targetSelector,
  children,
  ...props
}: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  useHeroScroll(heroRef, targetSelector, copyRef);

  return (
    <Root {...props} ref={heroRef} className={cn(heroFrame, 'hero-cover')}>
      <HeroBackdrop src={image} alt={imageAlt} />
      <div className={cn(wideContentWidth, 'relative z-1')}>
        <div className={cn(heroCopyColumn, 'hero-copy-space')}>
          <div ref={copyRef} className="hero-copy relative w-full pt-21.25 pb-23.75 max-sm:pt-12.5">
            {children}
          </div>
        </div>
      </div>
      <ImageCredit credit={imageCredit} className={heroImageCredit} />
    </Root>
  );
}
