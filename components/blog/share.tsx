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
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        setStatus('Could not share');
      }
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Share this post"
        title="Share this post"
        className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center text-fd-muted-foreground print:hidden"
        onClick={onShare}
      >
        <ShareIcon className="size-3.5" aria-hidden="true" />
      </button>
      <span className="sr-only" role="status">
        {status}
      </span>
    </>
  );
}
