'use client';

import { ShareIcon } from 'lucide-react';
import { useState } from 'react';

export function SharePost() {
  const [status, setStatus] = useState('');

  async function onShare() {
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url: location.href });
        setStatus('Shared');
      } else {
        await navigator.clipboard.writeText(location.href);
        setStatus('Link copied');
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setStatus('Could not share');
    }
  }

  return (
    <button
      type="button"
      className="mt-3 flex min-h-11 cursor-pointer items-center gap-2 text-[12px] text-fd-muted-foreground"
      onClick={onShare}
    >
      <ShareIcon className="size-3.5" aria-hidden="true" />
      <span role="status">{status || 'Share this entry'}</span>
    </button>
  );
}
