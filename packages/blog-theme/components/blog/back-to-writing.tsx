'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type ReactNode, useEffect, useSyncExternalStore } from 'react';
import {
  cancelFeedRestore,
  homeFeedKey,
  readFeedPosition,
  requestFeedRestore,
  subscribeFeed,
} from '../../lib/feed-state';
import { backLink } from '../../lib/styles';

function hasHomePosition() {
  return readFeedPosition(homeFeedKey) !== undefined;
}

export function BackToWriting({
  children = 'Back to the writing',
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  const restore = useSyncExternalStore(subscribeFeed, hasHomePosition, () => false);
  const pathname = usePathname();

  useEffect(() => {
    return () => {
      // A different destination supersedes an unfinished return to the homepage.
      if (window.location.pathname !== '/') cancelFeedRestore(homeFeedKey);
    };
  }, [pathname]);

  return (
    <Link
      href={restore ? '/' : '/#writing'}
      scroll={!restore}
      onNavigate={() => {
        if (restore) requestFeedRestore(homeFeedKey);
      }}
      className={className ?? backLink}
    >
      <span aria-hidden="true">← </span>
      {children}
    </Link>
  );
}
