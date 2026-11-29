'use client';

import { type ReactNode } from 'react';
import type { BlogImageCredit } from '@/lib/blog';
import { cn } from '@/lib/cn';
import { wideContentWidth, heroCopyColumn } from '@/lib/styles';
import { Hero } from '@/components/blog/hero';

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
  if (!image) {
    return (
      <header className={cn(wideContentWidth, 'py-8 max-sm:py-6')}>
        <div className={heroCopyColumn}>{children}</div>
      </header>
    );
  }

  return (
    <Hero
      as="header"
      data-article-hero=""
      image={image}
      imageAlt={imageAlt}
      imageCredit={imageCredit}
      targetSelector="[data-article-surface]"
    >
      {children}
    </Hero>
  );
}
