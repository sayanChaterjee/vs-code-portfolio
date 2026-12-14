'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import type { IconType } from 'react-icons';
import {
  VscColorMode,
  VscCopy,
  VscFilePdf,
  VscGithubAlt,
  VscLayoutSidebarLeft,
  VscLinkExternal,
  VscMail,
  VscSearch,
} from 'react-icons/vsc';

import { files } from '@/content/files';
import { profile } from '@/content/profile';
import { cn } from '@/lib/cn';
import { readStoredTheme, themes, type ThemeId } from '@/lib/theme';
import { useCopyEmail } from '@/lib/useCopyEmail';
import { useShell, type PaletteMode } from './ShellProvider';

interface PaletteItem {
  id: string;
  label: string;
  detail?: string;
  icon: ReactNode;
  keywords?: string;
  run: () => void;
  preview?: () => void;
}

const iconOf = (Icon: IconType) => <Icon className="shrink-0 text-muted" aria-hidden />;

function matches(item: PaletteItem, query: string) {
  const haystack = `${item.label} ${item.detail ?? ''} ${item.keywords ?? ''}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

function useShortcuts() {
  const { openPalette, toggleExplorer, palette, closePalette, setDrawerOpen } = useShell();

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const mod = event.metaKey || event.ctrlKey;
      const key = event.key.toLowerCase();
      if (mod && event.shiftKey && key === 'p') {
        event.preventDefault();
        openPalette('commands');
      } else if (mod && (key === 'k' || key === 'p')) {
        event.preventDefault();
        if (palette) closePalette();
        else openPalette('files');
      } else if (mod && key === 'b') {
        event.preventDefault();
        toggleExplorer();
      } else if (key === 'escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openPalette, toggleExplorer, palette, closePalette, setDrawerOpen]);
}

function PaletteDialog({
  mode: requestedMode,
  onClose,
}: {
  mode: PaletteMode;
  onClose: () => void;
}) {
  const router = useRouter();
  const { toggleExplorer, theme, setTheme } = useShell();
  const copyEmail = useCopyEmail();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [originalTheme] = useState<ThemeId>(theme);

  const themeIndex = Math.max(
    0,
    themes.findIndex((t) => t.id === originalTheme),
  );
  const [mode, setMode] = useState(requestedMode);
  const [query, setQuery] = useState(requestedMode === 'commands' ? '> ' : '');
  const [active, setActive] = useState(requestedMode === 'themes' ? themeIndex : 0);

  const [lastRequested, setLastRequested] = useState(requestedMode);
  if (lastRequested !== requestedMode) {
    setLastRequested(requestedMode);
    setMode(requestedMode);
    setQuery(requestedMode === 'commands' ? '> ' : '');
    setActive(requestedMode === 'themes' ? themeIndex : 0);
  }

  const view: PaletteMode =
    mode === 'themes' ? 'themes' : query.startsWith('>') ? 'commands' : 'files';
  const term = view === 'commands' ? query.slice(1).trim() : query.trim();

  const items = useMemo<PaletteItem[]>(() => {
    const done = (fn: () => void) => () => {
      onClose();
      fn();
    };
    const open = (url: string) => () => window.open(url, '_blank', 'noopener,noreferrer');

    if (view === 'themes') {
      return themes.map((t) => ({
        id: t.id,
        label: t.label,
        detail: t.id === originalTheme ? 'current' : undefined,
        icon: iconOf(VscColorMode),
        run: done(() => setTheme(t.id)),
        preview: () => {
          document.documentElement.dataset.theme = t.id;
        },
      }));
    }

    if (view === 'commands') {
      return [
        {
          id: 'theme',
          label: 'Preferences: Color Theme',
          icon: iconOf(VscColorMode),
          keywords: 'dark light appearance',
          run: () => {
            setMode('themes');
            setQuery('');
            setActive(themeIndex);
          },
        },
        {
          id: 'explorer',
          label: 'View: Toggle Explorer',
          detail: 'Ctrl+B',
          icon: iconOf(VscLayoutSidebarLeft),
          keywords: 'sidebar files',
          run: done(toggleExplorer),
        },
        {
          id: 'copy-email',
          label: 'Contact: Copy Email Address',
          detail: profile.email,
          icon: iconOf(VscCopy),
          run: done(copyEmail),
        },
        {
          id: 'mail',
          label: 'Contact: Send Email',
          icon: iconOf(VscMail),
          run: done(() => {
            window.location.assign(`mailto:${profile.email}`);
          }),
        },
        {
          id: 'github',
          label: 'Open: GitHub Profile',
          icon: iconOf(VscGithubAlt),
          run: done(open(profile.github.url)),
        },
        {
          id: 'resume',
          label: 'Open: Resume',
          icon: iconOf(VscFilePdf),
          keywords: 'cv pdf download',
          run: done(() => router.push('/resume')),
        },
        {
          id: 'leetcode',
          label: 'Open: LeetCode Profile',
          icon: iconOf(VscLinkExternal),
          run: done(open(profile.leetcode.url)),
        },
        {
          id: 'linkedin',
          label: 'Open: LinkedIn Profile',
          icon: iconOf(VscLinkExternal),
          run: done(open(profile.linkedin)),
        },
      ];
    }

    return files.map((file) => ({
      id: file.path,
      label: file.name,
      detail: file.description,
      icon: <Image src={file.icon} alt="" width={16} height={16} className="shrink-0" />,
      keywords: file.language,
      run: done(() => router.push(file.path)),
    }));
  }, [view, onClose, setTheme, themeIndex, originalTheme, toggleExplorer, copyEmail, router]);

  const results = useMemo(() => items.filter((item) => matches(item, term)), [items, term]);
  const activeIndex = Math.min(active, Math.max(results.length - 1, 0));
  const activeItem = results[activeIndex];

  useEffect(() => {
    activeItem?.preview?.();
  }, [activeItem]);
  useEffect(
    () => () => {
      document.documentElement.dataset.theme = readStoredTheme() ?? originalTheme;
    },
    [originalTheme],
  );

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    return () => previous?.focus?.();
  }, []);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActive((activeIndex + 1) % Math.max(results.length, 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActive((activeIndex - 1 + results.length) % Math.max(results.length, 1));
        break;
      case 'Enter':
        event.preventDefault();
        activeItem?.run();
        break;
      case 'Escape':
        event.preventDefault();
        onClose();
        break;
      case 'Tab':
        event.preventDefault();
        break;
    }
  };

  const placeholder =
    view === 'themes'
      ? 'Select Color Theme (Up/Down to preview)'
      : 'Search files by name — type > for commands';

  return (
    <div className="fixed inset-0 z-50 flex justify-center px-3 pt-[12vh]" onKeyDown={onKeyDown}>
      <motion.div
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 500, damping: 36 }}
        className="relative h-fit w-full max-w-xl overflow-hidden rounded-xl border border-line bg-sidebar shadow-[0_24px_80px_-12px_rgb(0_0_0/0.6)]"
      >
        <div className="flex items-center gap-2 border-b border-line px-3">
          <VscSearch className="shrink-0 text-muted" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder={placeholder}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={activeItem ? `${listId}-${activeItem.id}` : undefined}
            aria-autocomplete="list"
            spellCheck={false}
            className="h-11 w-full bg-transparent text-sm text-fg outline-none placeholder:text-muted"
          />
        </div>

        <ul ref={listRef} id={listId} role="listbox" className="max-h-80 overflow-y-auto p-1.5">
          {results.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-muted">No matching results</li>
          )}
          {results.map((item, index) => (
            <li
              key={item.id}
              id={`${listId}-${item.id}`}
              data-index={index}
              role="option"
              aria-selected={index === activeIndex}
              onMouseMove={() => index !== activeIndex && setActive(index)}
              onClick={item.run}
              className={cn(
                'relative flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm',
                index === activeIndex ? 'text-fg-strong' : 'text-fg',
              )}
            >
              {index === activeIndex && (
                <motion.span
                  layoutId="palette-active"
                  className="absolute inset-0 rounded-md bg-accent/15"
                  transition={{ type: 'spring', stiffness: 700, damping: 45 }}
                />
              )}
              <span className="relative flex items-center">{item.icon}</span>
              <span className="relative truncate">{item.label}</span>
              {item.detail && (
                <span className="relative ml-auto truncate pl-4 text-xs text-muted">
                  {item.detail}
                </span>
              )}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

export function CommandPalette() {
  const { palette, closePalette } = useShell();
  useShortcuts();

  return (
    <AnimatePresence>
      {palette && <PaletteDialog key="palette" mode={palette} onClose={closePalette} />}
    </AnimatePresence>
  );
}
