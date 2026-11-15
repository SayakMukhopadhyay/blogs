'use client';

import Link from 'next/link';
import { type ReactNode, useSyncExternalStore } from 'react';
import { subscribeFeed } from '../../lib/feed-state';
import { backLink } from '../../lib/styles';

function hasHomePosition() {
  try {
    const position = sessionStorage.getItem('umbra:feed:/:position');
    return position !== null && Number.isFinite(Number(position)) && Number(position) >= 0;
  } catch {
    return false;
  }
}

export function BackToWriting({
  children = 'Back to the writing',
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  const restore = useSyncExternalStore(subscribeFeed, hasHomePosition, () => false);
  return (
    <Link href={restore ? '/' : '/#writing'} scroll={!restore} className={className ?? backLink}>
      <span aria-hidden="true">← </span>
      {children}
    </Link>
  );
}
