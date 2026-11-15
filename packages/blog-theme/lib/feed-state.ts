const counts = new Map<string, number>();
export const feedChange = 'umbra-feed-change';

export function saveFeedPosition(key: string) {
  try {
    sessionStorage.setItem(`${key}:position`, String(window.scrollY));
  } catch {
    /* Optional restoration. */
  }
}

export function readFeedCount(key: string, total: number) {
  let stored = counts.get(key);
  if (stored === undefined) {
    try {
      const value = sessionStorage.getItem(key);
      if (value !== null) stored = Number(value);
    } catch {
      /* Storage can be unavailable in private contexts. */
    }
  }
  return Math.min(total, Math.max(Math.min(3, total), Number.isSafeInteger(stored) ? stored! : 3));
}

export function writeFeedCount(key: string, count: number) {
  counts.set(key, count);
  try {
    sessionStorage.setItem(key, String(count));
  } catch {
    /* In-memory state still works. */
  }
  window.dispatchEvent(new Event(feedChange));
}

export function subscribeFeed(listener: () => void) {
  window.addEventListener(feedChange, listener);
  window.addEventListener('popstate', listener);
  return () => {
    window.removeEventListener(feedChange, listener);
    window.removeEventListener('popstate', listener);
  };
}
