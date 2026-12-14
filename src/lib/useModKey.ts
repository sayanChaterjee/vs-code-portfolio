'use client';

import { useSyncExternalStore } from 'react';

const noopSubscribe = () => () => {};

export function useModKey() {
  return useSyncExternalStore(
    noopSubscribe,
    () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘' : 'Ctrl '),
    () => '⌘',
  );
}
