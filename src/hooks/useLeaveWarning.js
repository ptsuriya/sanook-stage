import { useEffect } from 'react';

/** Asks before the page is closed in the middle of a draw or a race. */
export function useLeaveWarning(busy) {
  useEffect(() => {
    if (!busy) return;
    const warn = (e) => e.preventDefault();
    addEventListener('beforeunload', warn);
    return () => removeEventListener('beforeunload', warn);
  }, [busy]);
}
