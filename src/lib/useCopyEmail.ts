'use client';

import { useCallback } from 'react';

import { useShell } from '@/components/shell/ShellProvider';
import { profile } from '@/content/profile';

export function useCopyEmail() {
  const { notify } = useShell();
  return useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      notify(`Copied ${profile.email} to clipboard`);
    } catch {
      window.location.assign(`mailto:${profile.email}`);
    }
  }, [notify]);
}
