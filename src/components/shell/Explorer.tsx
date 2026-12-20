'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useId, useState, type ReactNode } from 'react';
import { VscChevronRight } from 'react-icons/vsc';

import { files, type EditorFile } from '@/content/files';
import { cn } from '@/lib/cn';
import { ease, quick } from '@/lib/motion';
import { useShell } from './ShellProvider';

function FileRow({ file, depth, idPrefix }: { file: EditorFile; depth: number; idPrefix: string }) {
  const pathname = usePathname();
  const active = pathname === file.path;
  return (
    <li>
      <Link
        href={file.path}
        aria-current={active ? 'page' : undefined}
        style={{ paddingLeft: `${1.25 + depth * 0.75}rem` }}
        className={cn(
          'relative flex h-11 items-center gap-2 pr-3 text-sm transition-colors md:h-8',
          active ? 'text-fg' : 'text-sub hover:bg-card hover:text-fg',
        )}
      >
        {active && (
          <motion.span
            layoutId={`${idPrefix}-explorer-active`}
            className="absolute inset-0 bg-raised"
            transition={quick}
          />
        )}
        <Image src={file.icon} alt="" width={16} height={16} className="relative" />
        <span className="relative truncate">{file.name}</span>
      </Link>
    </li>
  );
}

function Folder({ name, children }: { name: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  const listId = useId();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={listId}
        className="mt-2 flex h-11 w-full items-center gap-1 px-5 text-[13px] text-muted transition-colors hover:text-fg md:h-8"
      >
        {name}
        <motion.span animate={{ rotate: open ? 90 : 0 }} transition={quick}>
          <VscChevronRight aria-hidden />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            id={listId}
            key="files"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={quick}
            className="overflow-hidden"
          >
            {children}
          </motion.ul>
        )}
      </AnimatePresence>
    </>
  );
}

function ExplorerTree({ idPrefix }: { idPrefix: string }) {
  const all: readonly EditorFile[] = files;
  const topLevel = all.filter((file) => !file.subfolder);
  const subfolders = [...new Set(all.flatMap((file) => (file.subfolder ? [file.subfolder] : [])))];

  return (
    <div className="flex h-full w-[232px] flex-col overflow-y-auto">
      <div className="flex h-10 shrink-0 items-center px-5 text-[13px] text-muted">Explorer</div>

      <ul>
        {topLevel.map((file) => (
          <FileRow key={file.path} file={file} depth={0} idPrefix={idPrefix} />
        ))}
        {subfolders.map((folder) => (
          <li key={folder}>
            <Folder name={folder}>
              {all
                .filter((file) => file.subfolder === folder)
                .map((file) => (
                  <FileRow key={file.path} file={file} depth={1} idPrefix={idPrefix} />
                ))}
            </Folder>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Explorer() {
  const { explorerOpen, drawerOpen, setDrawerOpen } = useShell();

  return (
    <>
      <AnimatePresence initial={false}>
        {explorerOpen && (
          <motion.aside
            aria-label="Explorer"
            initial={{ width: 0 }}
            animate={{ width: 232 }}
            exit={{ width: 0 }}
            transition={{ duration: 0.25, ease }}
            className="hidden shrink-0 overflow-hidden border-r border-line bg-deep md:block"
          >
            <ExplorerTree idPrefix="desktop" />
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-40 bg-black/55 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              aria-hidden
            />
            <motion.aside
              key="drawer"
              aria-label="Explorer"
              className="fixed inset-y-0 left-0 z-50 border-r border-line bg-deep md:hidden"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.25, ease }}
            >
              <ExplorerTree idPrefix="mobile" />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
