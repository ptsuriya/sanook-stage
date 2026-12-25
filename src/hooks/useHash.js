import { useSyncExternalStore } from 'react';

const subscribe = (listener) => {
  addEventListener('hashchange', listener);
  return () => removeEventListener('hashchange', listener);
};
/** The part of the address after #, which names the game. */
export const useHash = () => useSyncExternalStore(subscribe, () => location.hash.slice(1));
