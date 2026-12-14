'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { VscChevronRight, VscClose, VscSplitHorizontal } from 'react-icons/vsc';

import { files, findFile } from '@/content/files';
import { cn } from '@/lib/cn';
import { useShell } from './ShellProvider';

export function Tabs() {
  const pathname = usePathname();
  const { openTabs, closeTab } = useShell();
  const canClose = openTabs.length > 1;
  const tabs = files.filter((f) => openTabs.includes(f.path));

  return (
    <div className="flex h-9 shrink-0 items-stretch border-b border-line bg-tab">
      <div
        role="tablist"
        aria-label="Open files"
        className="flex min-w-0 [scrollbar-width:none] overflow-x-auto"
      >
        <AnimatePresence initial={false}>
          {tabs.map((file) => {
            const active = pathname === file.path;
            return (
              <motion.div
                key={file.path}
                layout
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.18 }}
                className={cn(
                  'group relative flex shrink-0 items-center border-r border-line',
                  active ? 'bg-tab-active text-fg-strong' : 'text-muted hover:text-fg',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="tab-indicator"
                    className="absolute inset-x-0 top-0 h-px bg-accent"
                    transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                  />
                )}
                <Link
                  href={file.path}
                  role="tab"
                  aria-selected={active}
                  className="flex h-full items-center gap-2 pr-1 pl-3 text-[13px] whitespace-nowrap"
                >
                  <Image src={file.icon} alt="" width={16} height={16} />
                  <span className={cn(!active && 'italic')}>{file.name}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => closeTab(file.path)}
                  disabled={!canClose}
                  aria-label={`Close ${file.name}`}
                  className={cn(
                    'mr-1.5 rounded p-0.5 transition-opacity hover:bg-hover disabled:invisible',
                    active
                      ? 'opacity-100'
                      : 'opacity-0 group-hover:opacity-100 focus-visible:opacity-100',
                  )}
                >
                  <VscClose size={14} aria-hidden />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      <div className="ml-auto hidden items-center px-3 text-muted sm:flex" aria-hidden>
        <VscSplitHorizontal />
      </div>
    </div>
  );
}

export function Breadcrumbs() {
  const pathname = usePathname();
  const file = findFile(pathname);
  if (!file) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex h-6 shrink-0 items-center gap-1 bg-tab-active px-4 text-xs text-muted"
    >
      {file.folder.map((segment) => (
        <span key={segment} className="flex items-center gap-1">
          {segment}
          <VscChevronRight aria-hidden />
        </span>
      ))}
      <Image src={file.icon} alt="" width={12} height={12} />
      <span className="text-fg/80">{file.name}</span>
    </nav>
  );
}
