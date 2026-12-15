'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from 'react';

import { useShell } from './ShellProvider';

const LINE_HEIGHT = 24;
const GUTTER_WIDTH = 56;
const CHAR_WIDTH = 7.8;
const MINIMAP_ROW = 3;

const syntaxColors = [
  'var(--syn-keyword)',
  'var(--syn-fn)',
  'var(--syn-string)',
  'var(--syn-var)',
  'var(--syn-type)',
  'var(--fg)',
  'var(--syn-comment)',
];

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(value: string) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) h = Math.imul(h ^ value.charCodeAt(i), 16777619);
  return h;
}

function useMinimapRows(pathname: string, count: number) {
  return useMemo(() => {
    const rand = mulberry32(hash(pathname));
    return Array.from({ length: count }, () => {
      if (rand() < 0.14) return [];
      const indent = Math.floor(rand() * 4) * 4;
      const segments = 1 + Math.floor(rand() * 4);
      return Array.from({ length: segments }, (_, i) => ({
        offset: i === 0 ? indent : 2,
        width: 3 + Math.floor(rand() * 14),
        color: syntaxColors[Math.floor(rand() * syntaxColors.length)]!,
      }));
    });
  }, [pathname, count]);
}

export function EditorPane({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { editorRef, cursorRef } = useShell();
  const contentRef = useRef<HTMLDivElement>(null);
  const lineHighlightRef = useRef<HTMLDivElement>(null);
  const minimapRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [lineCount, setLineCount] = useState(0);

  useEffect(() => {
    editorRef.current?.scrollTo({ top: 0 });
  }, [pathname, editorRef]);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setLineCount(Math.ceil(entry.contentRect.height / LINE_HEIGHT));
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const slider = sliderRef.current;
      const map = minimapRef.current;
      if (!slider || !map) return;
      const { scrollTop, scrollHeight, clientHeight } = editor;
      const mapHeight = Math.min(map.clientHeight, (scrollHeight / LINE_HEIGHT) * MINIMAP_ROW);
      const ratio = scrollHeight > 0 ? mapHeight / scrollHeight : 0;
      slider.style.height = `${Math.max(clientHeight * ratio, 16)}px`;
      slider.style.transform = `translateY(${scrollTop * ratio}px)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    editor.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      editor.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [editorRef, lineCount]);

  const onMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const editor = editorRef.current;
    if (!editor) return;
    const rect = editor.getBoundingClientRect();
    const y = event.clientY - rect.top + editor.scrollTop;
    const line = Math.max(1, Math.min(lineCount || 1, Math.floor(y / LINE_HEIGHT) + 1));
    const col = Math.max(
      1,
      Math.floor((event.clientX - rect.left - GUTTER_WIDTH) / CHAR_WIDTH) + 1,
    );
    if (cursorRef.current) cursorRef.current.textContent = `Ln ${line}, Col ${col}`;
    if (lineHighlightRef.current) {
      lineHighlightRef.current.style.transform = `translateY(${(line - 1) * LINE_HEIGHT}px)`;
      lineHighlightRef.current.style.opacity = '1';
    }
  };

  const onMouseLeave = () => {
    if (lineHighlightRef.current) lineHighlightRef.current.style.opacity = '0';
  };

  const onMinimapClick = (event: MouseEvent<HTMLDivElement>) => {
    const editor = editorRef.current;
    const map = minimapRef.current;
    if (!editor || !map) return;
    const mapHeight = Math.min(map.clientHeight, lineCount * MINIMAP_ROW);
    const fraction = (event.clientY - map.getBoundingClientRect().top) / mapHeight;
    editor.scrollTo({
      top: fraction * editor.scrollHeight - editor.clientHeight / 2,
      behavior: 'smooth',
    });
  };

  const rows = useMinimapRows(pathname, lineCount);

  return (
    <div className="relative flex min-h-0 flex-1">
      <div
        ref={editorRef}
        id="editor"
        tabIndex={-1}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="relative min-w-0 flex-1 overflow-x-hidden overflow-y-auto outline-none"
      >
        <div className="relative flex min-h-full">
          <div
            aria-hidden
            className="sticky left-0 hidden w-14 shrink-0 bg-editor pr-4 text-right font-mono text-xs text-syn-comment select-none md:block"
          >
            {Array.from({ length: lineCount }, (_, i) => (
              <div key={i} className="h-6 leading-6">
                {i + 1}
              </div>
            ))}
          </div>

          <div
            ref={lineHighlightRef}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-6 border-y border-line opacity-0 transition-[opacity,transform] duration-75 md:block"
          />

          <div ref={contentRef} className="relative min-w-0 flex-1">
            {children}
          </div>
        </div>
      </div>

      <div
        ref={minimapRef}
        onClick={onMinimapClick}
        aria-hidden
        className="relative hidden w-[72px] shrink-0 cursor-pointer overflow-hidden border-l border-line/60 py-1 pl-2 lg:block"
      >
        {rows.map((segments, i) => (
          <div key={i} className="flex h-[3px] items-center">
            {segments.map((s, j) => (
              <span
                key={j}
                className="h-[2px] rounded-full opacity-40"
                style={{ marginLeft: s.offset, width: s.width, background: s.color }}
              />
            ))}
          </div>
        ))}
        <div
          ref={sliderRef}
          className="absolute inset-x-0 top-0 bg-fg/8 transition-colors hover:bg-fg/12"
        />
      </div>
    </div>
  );
}
