'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { IconType } from 'react-icons';
import {
  VscAccount,
  VscCode,
  VscExtensions,
  VscFilePdf,
  VscFiles,
  VscMail,
  VscSearch,
  VscSettingsGear,
} from 'react-icons/vsc';

import { cn } from '@/lib/cn';
import { useShell } from './ShellProvider';

type Item =
  | { label: string; Icon: IconType; href: string }
  | { label: string; Icon: IconType; action: 'explorer' | 'search' | 'settings' };

const topItems: Item[] = [
  { label: 'Explorer', Icon: VscFiles, action: 'explorer' },
  { label: 'Search', Icon: VscSearch, action: 'search' },
  { label: 'Projects', Icon: VscCode, href: '/projects' },
  { label: 'Skills', Icon: VscExtensions, href: '/skills' },
  { label: 'Contact', Icon: VscMail, href: '/contact' },
  { label: 'Resume', Icon: VscFilePdf, href: '/resume' },
];

const bottomItems: Item[] = [
  { label: 'About', Icon: VscAccount, href: '/about' },
  { label: 'Color theme', Icon: VscSettingsGear, action: 'settings' },
];

export function ActivityBar() {
  const pathname = usePathname();
  const { toggleExplorer, explorerOpen, openPalette } = useShell();

  const renderItem = (item: Item) => {
    const active =
      'href' in item ? pathname === item.href : item.action === 'explorer' && explorerOpen;
    const className = cn(
      'group relative flex h-12 w-12 items-center justify-center transition-colors',
      active ? 'text-fg' : 'text-muted hover:text-fg',
    );
    const content = (
      <>
        {'href' in item && active && (
          <motion.span
            layoutId="activity-indicator"
            className="absolute inset-y-2 left-0 w-0.5 rounded-r bg-accent"
            transition={{ type: 'spring', stiffness: 500, damping: 35 }}
          />
        )}
        {'action' in item && item.action === 'explorer' && active && (
          <span className="absolute inset-y-2 left-0 w-0.5 rounded-r bg-fg/70" />
        )}
        <item.Icon size={22} aria-hidden />
        <span
          role="tooltip"
          className="pointer-events-none absolute left-full z-50 ml-2 hidden rounded-md border border-line bg-sidebar px-2 py-1 text-xs whitespace-nowrap text-fg opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block"
        >
          {item.label}
        </span>
      </>
    );

    if ('href' in item) {
      return (
        <Link
          key={item.label}
          href={item.href}
          aria-label={item.label}
          aria-current={active ? 'page' : undefined}
          className={className}
        >
          {content}
        </Link>
      );
    }

    const onClick = {
      explorer: toggleExplorer,
      search: () => openPalette('files'),
      settings: () => openPalette('themes'),
    }[item.action];

    return (
      <button
        key={item.label}
        type="button"
        aria-label={item.label}
        aria-pressed={item.action === 'explorer' ? explorerOpen : undefined}
        onClick={onClick}
        className={className}
      >
        {content}
      </button>
    );
  };

  return (
    <nav
      aria-label="Activity bar"
      className="z-20 flex w-12 shrink-0 flex-col justify-between border-r border-line bg-activity"
    >
      <div className="flex flex-col">{topItems.map(renderItem)}</div>
      <div className="flex flex-col">{bottomItems.map(renderItem)}</div>
    </nav>
  );
}
