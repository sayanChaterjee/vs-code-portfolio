'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { VscArrowLeft, VscArrowRight, VscLayoutSidebarLeft, VscSearch } from 'react-icons/vsc';

import { findFile } from '@/content/files';
import { profile } from '@/content/profile';
import { cn } from '@/lib/cn';
import { useShell } from './ShellProvider';
import { Kbd } from '@/components/ui/Kbd';
import { useModKey } from '@/lib/useModKey';

const menus = ['File', 'Edit', 'Selection', 'View', 'Go', 'Run', 'Terminal', 'Help'];

export function Titlebar() {
  const pathname = usePathname();
  const { openPalette, toggleExplorer, explorerOpen } = useShell();
  const file = findFile(pathname);
  const modKey = useModKey();

  return (
    <header className="relative z-30 flex h-9 shrink-0 items-center gap-2 border-b border-line bg-titlebar px-3 text-[13px] select-none">
      <Image src="/logos/vscode_icon.svg" alt="" width={16} height={16} priority />
      <nav aria-label="Menu" className="hidden items-center text-muted min-[1360px]:flex">
        {menus.map((menu) => (
          <span
            key={menu}
            className="cursor-default rounded px-2 py-0.5 hover:bg-hover hover:text-fg"
          >
            {menu}
          </span>
        ))}
      </nav>

      <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2">
        <div className="hidden items-center gap-1 text-muted sm:flex">
          <button
            type="button"
            onClick={() => history.back()}
            aria-label="Go back"
            className="rounded p-1 hover:bg-hover hover:text-fg"
          >
            <VscArrowLeft />
          </button>
          <button
            type="button"
            onClick={() => history.forward()}
            aria-label="Go forward"
            className="rounded p-1 hover:bg-hover hover:text-fg"
          >
            <VscArrowRight />
          </button>
        </div>
        <button
          type="button"
          onClick={() => openPalette('files')}
          className="group flex h-6 w-[min(52vw,26rem)] items-center gap-2 rounded-md border border-line bg-editor/60 px-2.5 text-xs text-muted transition-colors hover:border-accent/50 hover:text-fg"
        >
          <VscSearch className="shrink-0" />
          <span className="truncate">
            {profile.handle} — {file?.name ?? 'search files'}
          </span>
          <Kbd className="ml-auto hidden sm:inline-flex">{modKey}K</Kbd>
        </button>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button
          type="button"
          onClick={toggleExplorer}
          aria-label="Toggle explorer"
          aria-pressed={explorerOpen}
          className={cn(
            'hidden rounded p-1 hover:bg-hover md:block',
            explorerOpen ? 'text-fg' : 'text-muted',
          )}
        >
          <VscLayoutSidebarLeft />
        </button>
        <div className="flex items-center gap-2" aria-hidden>
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="size-3 rounded-full bg-[#ff5f57]" />
        </div>
      </div>
    </header>
  );
}
