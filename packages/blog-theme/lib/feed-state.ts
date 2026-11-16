const counts = new Map<string, number>();
const requestedPositions = new Map<string, number>();
export const feedChange = 'umbra-feed-change';
export const homeFeedKey = 'umbra:feed:/';

export function readFeedPosition(key: string) {
  try {
    const value = sessionStorage.getItem(`${key}:position`);
    if (value === null || value.trim() === '') return;
    const position = Number(value);
    if (Number.isFinite(position) && position >= 0) return position;
  } catch {
    /* Optional restoration. */
  }
}

/** Called only for an explicit same-tab return to the feed. Reloads discard this request. */
export function requestFeedRestore(key: string) {
  const position = readFeedPosition(key);
  if (position !== undefined) requestedPositions.set(key, position);
}

export function cancelFeedRestore(key: string) {
  requestedPositions.delete(key);
}

/** Run inside the scheduled frame so cancelled/StrictMode effects do not consume the request. */
export function restoreFeedPosition(key: string) {
  const position = requestedPositions.get(key);
  if (position === undefined) return;
  window.scrollTo({ top: position, behavior: 'instant' });
  requestedPositions.delete(key);
}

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
