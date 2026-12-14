'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useId, useState, type ReactNode } from 'react';
import { VscChevronRight, VscEllipsis } from 'react-icons/vsc';

import { files, type EditorFile } from '@/content/files';
import { cn } from '@/lib/cn';
import { useShell } from './ShellProvider';

function FileRow({ file, depth, idPrefix }: { file: EditorFile; depth: number; idPrefix: string }) {
  const pathname = usePathname();
  const active = pathname === file.path;
  return (
    <li>
      <Link
        href={file.path}
        aria-current={active ? 'page' : undefined}
        style={{ paddingLeft: `${1.5 + depth * 0.75}rem` }}
        className={cn(
          'relative flex h-[26px] items-center gap-2 pr-3 text-[13px] transition-colors',
          active ? 'text-fg-strong' : 'text-fg/80 hover:bg-hover hover:text-fg',
        )}
      >
        {active && (
          <motion.span
            layoutId={`${idPrefix}-explorer-active`}
            className="absolute inset-0 border-l-2 border-accent/50 bg-accent/12"
            transition={{ type: 'spring', stiffness: 500, damping: 40 }}
          />
        )}
        <Image src={file.icon} alt="" width={16} height={16} className="relative" />
        <span className="relative truncate">{file.name}</span>
      </Link>
    </li>
  );
}

function Folder({
  name,
  depth,
  bold,
  children,
}: {
  name: string;
  depth: number;
  bold?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(true);
  const listId = useId();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={listId}
        style={{ paddingLeft: `${0.25 + depth * 0.75}rem` }}
        className={cn(
          'flex h-[26px] w-full items-center gap-1 hover:bg-hover',
          bold
            ? 'h-6 text-[11px] font-bold tracking-wide text-fg uppercase'
            : 'text-[13px] text-fg/80 hover:text-fg',
        )}
      >
        <motion.span animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.15 }}>
          <VscChevronRight aria-hidden />
        </motion.span>
        {name}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            id={listId}
            key="files"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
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
    <div className="flex h-full w-60 flex-col">
      <div className="flex h-9 shrink-0 items-center justify-between px-5 text-[11px] tracking-wider text-muted uppercase">
        Explorer
        <VscEllipsis aria-hidden />
      </div>

      <Folder name="Portfolio" depth={0} bold>
        {topLevel.map((file) => (
          <FileRow key={file.path} file={file} depth={0} idPrefix={idPrefix} />
        ))}
        {subfolders.map((folder) => (
          <li key={folder}>
            <Folder name={folder} depth={1}>
              {all
                .filter((file) => file.subfolder === folder)
                .map((file) => (
                  <FileRow key={file.path} file={file} depth={1} idPrefix={idPrefix} />
                ))}
            </Folder>
          </li>
        ))}
      </Folder>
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
            animate={{ width: 240 }}
            exit={{ width: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 40 }}
            className="hidden shrink-0 overflow-hidden border-r border-line bg-sidebar md:block"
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
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              aria-hidden
            />
            <motion.aside
              key="drawer"
              aria-label="Explorer"
              className="fixed inset-y-0 left-0 z-50 border-r border-line bg-sidebar shadow-2xl md:hidden"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 40 }}
            >
              <ExplorerTree idPrefix="mobile" />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
