'use client';

import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import {
  VscBell,
  VscCheckAll,
  VscError,
  VscRemote,
  VscSourceControl,
  VscSync,
  VscWarning,
} from 'react-icons/vsc';

import { findFile } from '@/content/files';
import { profile } from '@/content/profile';
import { useShell } from './ShellProvider';

const timeFormatter = new Intl.DateTimeFormat('en-IN', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: profile.timeZone,
});

function subscribeClock(callback: () => void) {
  const id = window.setInterval(callback, 10_000);
  return () => window.clearInterval(id);
}

function useLocalTime() {
  return useSyncExternalStore(
    subscribeClock,
    () => timeFormatter.format(Date.now()),
    () => '',
  );
}

const item = 'flex h-full items-center gap-1 px-2 hover:bg-white/10 transition-colors';

export function StatusBar() {
  const pathname = usePathname();
  const { cursorRef, openPalette } = useShell();
  const file = findFile(pathname);
  const time = useLocalTime();

  return (
    <footer className="relative z-30 flex h-6 shrink-0 items-center justify-between bg-statusbar text-xs text-statusbar-fg select-none">
      <div className="flex h-full items-center">
        <span className="flex h-full items-center bg-black/15 px-2.5" aria-hidden>
          <VscRemote />
        </span>
        <a
          href={profile.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className={item}
          aria-label="GitHub profile, branch main"
        >
          <VscSourceControl aria-hidden />
          main
          <VscSync aria-hidden className="ml-1" />
        </a>
        <span className={item} aria-label="No problems">
          <VscError aria-hidden /> 0 <VscWarning aria-hidden className="ml-1" /> 0
        </span>
      </div>

      <div className="flex h-full items-center">
        <span ref={cursorRef} className={`${item} hidden tabular-nums md:flex`}>
          Ln 1, Col 1
        </span>
        <span className={`${item} hidden lg:flex`}>Spaces: 2</span>
        <span className={`${item} hidden lg:flex`}>UTF-8</span>
        {file && (
          <button
            type="button"
            className={`${item} hidden sm:flex`}
            onClick={() => openPalette('files')}
          >
            {file.language}
          </button>
        )}
        <span className={`${item} hidden md:flex`}>
          <VscCheckAll aria-hidden /> Prettier
        </span>
        {time && (
          <span className={`${item} tabular-nums`} title={`Local time in ${profile.location}`}>
            {time} IST
          </span>
        )}
        <span className={item} aria-hidden>
          <VscBell />
        </span>
      </div>
    </footer>
  );
}
