import { useEffect, useEffectEvent } from 'react';

export function useKey(handle) {
  const onKey = useEffectEvent(handle);
  useEffect(() => {
    const listener = (e) => onKey(e);
    addEventListener('keydown', listener);
    return () => removeEventListener('keydown', listener);
  }, []);
}
export const useEscape = (close) => useKey((e) => e.key === 'Escape' && close());
