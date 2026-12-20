'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, type MouseEvent } from 'react';

import { useShell } from './ShellProvider';

const ROW_HEIGHT = 3;
const shades = ['bg-fg/40', 'bg-fg/25', 'bg-fg/15'] as const;

function createRandom(text: string) {
  let seed = 2166136261;
  for (let i = 0; i < text.length; i++) seed = Math.imul(seed ^ text.charCodeAt(i), 16777619);
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createRows(pathname: string, count: number) {
  const random = createRandom(pathname);
  return Array.from({ length: count }, () => {
    if (random() < 0.14) return [];
    const indent = Math.floor(random() * 4) * 4;
    return Array.from({ length: 1 + Math.floor(random() * 4) }, (_, i) => ({
      offset: i === 0 ? indent : 2,
      width: 3 + Math.floor(random() * 14),
      shade: shades[Math.floor(random() * shades.length)],
    }));
  });
}

function measure(editor: HTMLElement, map: HTMLElement, lineCount: number) {
  const total = lineCount * ROW_HEIGHT;
  const view = Math.min(map.clientHeight, total);
  const visible = editor.scrollHeight > 0 ? editor.clientHeight / editor.scrollHeight : 1;
  const thumb = Math.min(view, Math.max(total * visible, 16));
  return { total, view, thumb, range: editor.scrollHeight - editor.clientHeight };
}

export function Minimap({ lineCount }: { lineCount: number }) {
  const pathname = usePathname();
  const { editorRef } = useShell();
  const mapRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const rows = useMemo(() => createRows(pathname, lineCount), [pathname, lineCount]);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const map = mapRef.current;
      if (!map || !rowsRef.current || !thumbRef.current) return;
      const { total, view, thumb, range } = measure(editor, map, lineCount);
      const progress = range > 0 ? Math.min(editor.scrollTop / range, 1) : 0;
      rowsRef.current.style.transform = `translateY(${-progress * (total - view)}px)`;
      thumbRef.current.style.height = `${thumb}px`;
      thumbRef.current.style.transform = `translateY(${progress * (view - thumb)}px)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    editor.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      editor.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [editorRef, lineCount]);

  const onClick = (event: MouseEvent<HTMLDivElement>) => {
    const editor = editorRef.current;
    const map = mapRef.current;
    if (!editor || !map) return;
    const { view, thumb, range } = measure(editor, map, lineCount);
    if (view <= thumb) return;
    const y = event.clientY - map.getBoundingClientRect().top - thumb / 2;
    const progress = Math.min(Math.max(y / (view - thumb), 0), 1);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    editor.scrollTo({ top: progress * range, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div
      ref={mapRef}
      onClick={onClick}
      aria-hidden
      className="relative hidden w-[72px] shrink-0 cursor-pointer overflow-hidden border-l border-line bg-editor lg:block"
    >
      <div ref={rowsRef} className="pl-2">
        {rows.map((segments, i) => (
          <div key={i} className="flex h-[3px] items-center">
            {segments.map((segment, j) => (
              <span
                key={j}
                className={`h-0.5 shrink-0 ${segment.shade}`}
                style={{ marginLeft: segment.offset, width: segment.width }}
              />
            ))}
          </div>
        ))}
      </div>
      <div
        ref={thumbRef}
        className="absolute inset-x-0 top-0 bg-fg/8 transition-colors hover:bg-fg/12"
      />
    </div>
  );
}
