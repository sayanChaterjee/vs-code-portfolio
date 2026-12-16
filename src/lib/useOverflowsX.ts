'use client';

import { useCallback, useSyncExternalStore, type RefObject } from 'react';

export function useOverflowsX(ref: RefObject<HTMLElement | null>): boolean {
  const subscribe = useCallback(
    (notify: () => void) => {
      const observer = new ResizeObserver(notify);
      if (ref.current) observer.observe(ref.current);
      document.fonts.addEventListener('loadingdone', notify);
      return () => {
        observer.disconnect();
        document.fonts.removeEventListener('loadingdone', notify);
      };
    },
    [ref],
  );

  return useSyncExternalStore(
    subscribe,
    () => ref.current !== null && ref.current.scrollWidth > ref.current.clientWidth,
    () => false,
  );
}
