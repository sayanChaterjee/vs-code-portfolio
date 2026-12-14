'use client';

import { usePathname, useRouter } from 'next/navigation';
import {
  createContext,
  use,
  useCallback,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from 'react';

import { defaultTabs, files } from '@/content/files';
import { DEFAULT_THEME, isThemeId, storeTheme, type ThemeId } from '@/lib/theme';

export type PaletteMode = 'files' | 'commands' | 'themes';

interface ShellContextValue {
  editorRef: RefObject<HTMLDivElement | null>;
  cursorRef: RefObject<HTMLSpanElement | null>;

  explorerOpen: boolean;
  toggleExplorer: () => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;

  palette: PaletteMode | null;
  openPalette: (mode?: PaletteMode) => void;
  closePalette: () => void;

  openTabs: readonly string[];
  closeTab: (path: string) => void;

  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;

  toast: Toast | null;
  notify: (message: string) => void;
}

export interface Toast {
  id: number;
  message: string;
}

const ShellContext = createContext<ShellContextValue | null>(null);

const THEME_EVENT = 'themechange';
function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
}
function getThemeSnapshot(): ThemeId {
  const value = document.documentElement.dataset.theme;
  return isThemeId(value) ? value : DEFAULT_THEME;
}
const getServerThemeSnapshot = (): ThemeId => DEFAULT_THEME;

const isDesktop = () => window.matchMedia('(min-width: 768px)').matches;

export function ShellProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const editorRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLSpanElement | null>(null);

  const [explorerOpen, setExplorerOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [palette, setPalette] = useState<PaletteMode | null>(null);
  const [tabSet, setTabSet] = useState<ReadonlySet<string>>(
    () => new Set([...defaultTabs, pathname]),
  );

  const [toast, setToast] = useState<Toast | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const notify = useCallback((message: string) => {
    window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message });
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);

  const setTheme = useCallback((next: ThemeId) => {
    document.documentElement.dataset.theme = next;
    storeTheme(next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleExplorer = useCallback(() => {
    if (isDesktop()) setExplorerOpen((open) => !open);
    else setDrawerOpen((open) => !open);
  }, []);

  const openTabs = useMemo(
    (): string[] => files.map((f) => f.path).filter((p) => p === pathname || tabSet.has(p)),
    [tabSet, pathname],
  );

  const closeTab = useCallback(
    (path: string) => {
      if (openTabs.length <= 1) return;
      if (path === pathname) {
        const index = openTabs.indexOf(path);
        const neighbour = openTabs[index + 1] ?? openTabs[index - 1];
        if (neighbour) router.push(neighbour);
      }
      setTabSet((prev) => {
        const next = new Set(prev);
        next.delete(path);
        return next;
      });
    },
    [openTabs, pathname, router],
  );

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    if (!tabSet.has(pathname)) setTabSet(new Set(tabSet).add(pathname));
    setDrawerOpen(false);
  }

  const value = useMemo<ShellContextValue>(
    () => ({
      editorRef,
      cursorRef,
      explorerOpen,
      toggleExplorer,
      drawerOpen,
      setDrawerOpen,
      palette,
      openPalette: (mode = 'files') => setPalette(mode),
      closePalette: () => setPalette(null),
      openTabs,
      closeTab,
      theme,
      setTheme,
      toast,
      notify,
    }),
    [
      explorerOpen,
      toggleExplorer,
      drawerOpen,
      palette,
      openTabs,
      closeTab,
      theme,
      setTheme,
      toast,
      notify,
    ],
  );

  return <ShellContext value={value}>{children}</ShellContext>;
}

export function useShell(): ShellContextValue {
  const ctx = use(ShellContext);
  if (!ctx) throw new Error('useShell must be used inside <ShellProvider>');
  return ctx;
}
