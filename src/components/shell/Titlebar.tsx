'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  VscArrowLeft,
  VscArrowRight,
  VscChevronDown,
  VscLayoutSidebarLeft,
  VscSearch,
} from 'react-icons/vsc';

import { findFile } from '@/content/files';
import { profile } from '@/content/profile';
import { cn } from '@/lib/cn';
import { useModKey } from '@/lib/useModKey';
import { useShell } from './ShellProvider';

const menus = ['File', 'Edit', 'Selection', 'View', 'Go', 'Run', 'Terminal', 'Help'];
const iconButton = 'rounded p-1 text-sub transition-colors hover:bg-raised hover:text-fg';

export function Titlebar() {
  const pathname = usePathname();
  const { openPalette, toggleExplorer, explorerOpen, drawerOpen } = useShell();
  const file = findFile(pathname);
  const modKey = useModKey();

  return (
    <header className="relative z-30 flex h-12 shrink-0 items-center gap-3 border-b border-line bg-deep px-4 text-[13px] text-sub select-none md:h-9 md:px-3.5">
      <Image src="/logos/vscode_icon.svg" alt="" width={17} height={17} priority />

      <button
        type="button"
        onClick={toggleExplorer}
        aria-expanded={drawerOpen}
        className="flex h-11 items-center gap-1.5 text-sm text-fg md:hidden"
      >
        <span className="sr-only">Browse files, current file: </span>
        {file?.name ?? 'Files'}
        <VscChevronDown className="text-muted" aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => openPalette('files')}
        aria-label="Search"
        className="-mr-3 ml-auto grid size-11 place-items-center md:hidden"
      >
        <VscSearch size={18} aria-hidden />
      </button>

      <div aria-hidden className="hidden items-center gap-5 min-[1360px]:flex">
        {menus.map((menu) => (
          <span key={menu} className="cursor-default">
            {menu}
          </span>
        ))}
      </div>

      <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 md:flex">
        <button
          type="button"
          onClick={() => history.back()}
          aria-label="Go back"
          className={iconButton}
        >
          <VscArrowLeft aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => history.forward()}
          aria-label="Go forward"
          className={iconButton}
        >
          <VscArrowRight aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => openPalette('files')}
          className="flex h-6 w-[min(44vw,26rem)] items-center gap-2 rounded-md border border-line bg-card px-2.5 transition-colors hover:border-line-strong hover:text-fg"
        >
          <VscSearch className="shrink-0" aria-hidden />
          <span className="truncate">
            {profile.handle} — {file?.name ?? 'search files'}
          </span>
          <kbd className="ml-auto shrink-0 font-mono text-xs text-muted">{modKey}K</kbd>
        </button>
      </div>

      <button
        type="button"
        onClick={toggleExplorer}
        aria-label="Toggle explorer"
        aria-pressed={explorerOpen}
        className={cn(iconButton, 'ml-auto hidden md:block', explorerOpen && 'text-fg')}
      >
        <VscLayoutSidebarLeft aria-hidden />
      </button>
    </header>
  );
}
