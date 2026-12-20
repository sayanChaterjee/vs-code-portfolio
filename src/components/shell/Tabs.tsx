'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { VscChevronRight, VscClose } from 'react-icons/vsc';

import { files, findFile } from '@/content/files';
import { cn } from '@/lib/cn';
import { quick } from '@/lib/motion';
import { useShell } from './ShellProvider';

export function Tabs() {
  const pathname = usePathname();
  const { openTabs, closeTab } = useShell();
  const canClose = openTabs.length > 1;
  const tabs = files.filter((f) => openTabs.includes(f.path));

  return (
    <div className="hidden h-9 shrink-0 items-stretch border-b border-line bg-deep md:flex">
      <nav aria-label="Open files" className="flex min-w-0 [scrollbar-width:none] overflow-x-auto">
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
                transition={quick}
                className={cn(
                  'group relative flex shrink-0 items-center border-r border-line',
                  active ? 'bg-editor text-fg' : 'text-muted hover:text-fg',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="tab-indicator"
                    className="absolute inset-x-0 top-0 h-0.5 bg-accent"
                    transition={quick}
                  />
                )}
                <Link
                  href={file.path}
                  aria-current={active ? 'page' : undefined}
                  className="flex h-full items-center gap-2 pr-1 pl-4 text-sm whitespace-nowrap"
                >
                  <Image src={file.icon} alt="" width={15} height={15} />
                  {file.name}
                </Link>
                <button
                  type="button"
                  onClick={() => closeTab(file.path)}
                  disabled={!canClose}
                  aria-label={`Close ${file.name}`}
                  className={cn(
                    'mr-1.5 rounded p-[5px] transition-opacity hover:bg-raised disabled:invisible',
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
      </nav>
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
      className="hidden h-7 shrink-0 items-center gap-1 px-5 text-[13px] text-muted md:flex"
    >
      {file.folder.map((segment) => (
        <span key={segment} className="flex items-center gap-1">
          {segment}
          <VscChevronRight aria-hidden />
        </span>
      ))}
      <span className="text-sub">{file.name}</span>
    </nav>
  );
}
