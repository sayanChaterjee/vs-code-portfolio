'use client';

import { motion } from 'motion/react';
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
import { Kbd } from '@/components/ui/Kbd';
import { cn } from '@/lib/cn';
import { ease } from '@/lib/motion';
import { readStoredTheme, themes, type ThemeId } from '@/lib/theme';
import { useCopyEmail } from '@/lib/useCopyEmail';
import { useShell, type PaletteMode } from './ShellProvider';

type Group = 'Files' | 'Commands' | 'Color themes';

interface PaletteItem {
  group: Group;
  id: string;
  label: string;
  detail?: string;
  icon: ReactNode;
  keywords?: string;
  run: () => void;
  preview?: () => void;
}

const iconOf = (Icon: IconType) => <Icon size={18} className="shrink-0 text-sub" aria-hidden />;

const termsOf = (query: string) => query.toLowerCase().split(/\s+/).filter(Boolean);

function matches(item: PaletteItem, terms: readonly string[]) {
  const haystack = `${item.label} ${item.detail ?? ''} ${item.keywords ?? ''}`.toLowerCase();
  return terms.every((term) => haystack.includes(term));
}

function Highlighted({ text, terms }: { text: string; terms: readonly string[] }) {
  if (terms.length === 0) return text;
  const pattern = terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  return text.split(new RegExp(`(${pattern})`, 'gi')).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="font-bold text-accent">
        {part}
      </span>
    ) : (
      part
    ),
  );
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
  const listRef = useRef<HTMLDivElement>(null);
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
  const terms = useMemo(() => termsOf(view === 'commands' ? query.slice(1) : query), [view, query]);

  const items = useMemo<PaletteItem[]>(() => {
    const done = (fn: () => void) => () => {
      onClose();
      fn();
    };
    const open = (url: string) => () => window.open(url, '_blank', 'noopener,noreferrer');

    if (view === 'themes') {
      return themes.map((t) => ({
        id: t.id,
        group: 'Color themes' as const,
        label: t.label,
        detail: t.id === originalTheme ? 'current' : undefined,
        icon: iconOf(VscColorMode),
        run: done(() => setTheme(t.id)),
        preview: () => {
          document.documentElement.dataset.theme = t.id;
        },
      }));
    }

    const commands: PaletteItem[] = [
      {
        id: 'theme',
        group: 'Commands',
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
        group: 'Commands',
        label: 'View: Toggle Explorer',
        detail: 'Ctrl+B',
        icon: iconOf(VscLayoutSidebarLeft),
        keywords: 'sidebar files',
        run: done(toggleExplorer),
      },
      {
        id: 'copy-email',
        group: 'Commands',
        label: 'Contact: Copy Email Address',
        detail: profile.email,
        icon: iconOf(VscCopy),
        run: done(copyEmail),
      },
      {
        id: 'mail',
        group: 'Commands',
        label: 'Contact: Send Email',
        icon: iconOf(VscMail),
        run: done(() => {
          window.location.assign(`mailto:${profile.email}`);
        }),
      },
      {
        id: 'github',
        group: 'Commands',
        label: 'Open: GitHub Profile',
        icon: iconOf(VscGithubAlt),
        run: done(open(profile.github.url)),
      },
      {
        id: 'resume',
        group: 'Commands',
        label: 'Open: Resume',
        icon: iconOf(VscFilePdf),
        keywords: 'cv pdf download',
        run: done(() => router.push('/resume')),
      },
      {
        id: 'leetcode',
        group: 'Commands',
        label: 'Open: LeetCode Profile',
        icon: iconOf(VscLinkExternal),
        run: done(open(profile.leetcode.url)),
      },
      {
        id: 'linkedin',
        group: 'Commands',
        label: 'Open: LinkedIn Profile',
        icon: iconOf(VscLinkExternal),
        run: done(open(profile.linkedin)),
      },
    ];
    if (view === 'commands') return commands;

    const fileItems = files.map((file) => ({
      id: file.path,
      group: 'Files' as const,
      label: file.name,
      detail: file.description,
      icon: <Image src={file.icon} alt="" width={18} height={18} className="shrink-0" />,
      keywords: file.language,
      run: done(() => router.push(file.path)),
    }));

    return [...fileItems, ...commands];
  }, [view, onClose, setTheme, themeIndex, originalTheme, toggleExplorer, copyEmail, router]);

  const results = useMemo(() => items.filter((item) => matches(item, terms)), [items, terms]);
  const groups = [...new Set(results.map((item) => item.group))];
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
    view === 'themes' ? 'Select a color theme, ↑ ↓ to preview' : 'Search files and commands';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center px-3 pt-16 md:pt-[88px]"
      onKeyDown={onKeyDown}
    >
      <motion.div
        className="absolute inset-0 bg-black/55"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        aria-hidden
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease }}
        className="relative h-fit w-full max-w-[640px] overflow-hidden rounded-[14px] border border-line-strong bg-card shadow-[0_24px_64px_rgb(0_0_0/0.4)]"
      >
        <div className="flex items-center gap-3 border-b border-line px-5">
          <VscSearch size={18} className="shrink-0 text-sub" aria-hidden />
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
            aria-label="Search files and commands"
            className="h-14 w-full min-w-0 bg-transparent text-[17px] text-fg outline-none placeholder:text-muted"
          />
          <button
            type="button"
            tabIndex={-1}
            onClick={onClose}
            aria-label="Close search"
            className="shrink-0"
          >
            <Kbd>Esc</Kbd>
          </button>
        </div>

        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label="Results"
          className="max-h-[min(26rem,52dvh)] scroll-py-2 overflow-y-auto px-2 pb-2"
        >
          {groups.map((group) => (
            <div key={group} role="group" aria-labelledby={`${listId}-${group}`}>
              <div
                id={`${listId}-${group}`}
                className="px-3 pt-3 pb-1.5 text-[13px] leading-[18px] text-muted"
              >
                {group}
              </div>
              {results.map((item, index) =>
                item.group === group ? (
                  <div
                    key={item.id}
                    id={`${listId}-${item.id}`}
                    data-index={index}
                    role="option"
                    aria-selected={index === activeIndex}
                    onMouseMove={() => index !== activeIndex && setActive(index)}
                    onClick={item.run}
                    className={cn(
                      'flex h-11 cursor-pointer items-center gap-3 rounded-lg px-3 text-[15px]',
                      index === activeIndex && 'bg-raised',
                    )}
                  >
                    {item.icon}
                    <span className="shrink-0 whitespace-nowrap">
                      <Highlighted text={item.label} terms={terms} />
                    </span>
                    {item.detail && (
                      <span className="ml-auto min-w-0 truncate pl-2 text-[13px] text-sub">
                        <Highlighted text={item.detail} terms={terms} />
                      </span>
                    )}
                  </div>
                ) : null,
              )}
            </div>
          ))}
        </div>
        {results.length === 0 && (
          <p className="px-5 pt-4 pb-6 text-[15px] text-sub">
            Nothing matches “{terms.join(' ')}”. Try a page name, or “theme”.
          </p>
        )}

        <div className="flex h-11 items-center gap-2 border-t border-line px-5 text-[13px] text-sub">
          <span aria-hidden className="hidden items-center gap-2 md:flex">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
            Move
            <Kbd className="ml-3">↵</Kbd>
            Open
          </span>
          <span role="status" className="ml-auto tabular-nums">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export function CommandPalette() {
  const { palette, closePalette } = useShell();
  useShortcuts();

  return palette ? <PaletteDialog mode={palette} onClose={closePalette} /> : null;
}
