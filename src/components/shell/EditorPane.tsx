'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';

import { Minimap } from './Minimap';
import { useShell } from './ShellProvider';

const LINE_HEIGHT = 24;
const GUTTER_WIDTH = 56;
const CHAR_WIDTH = 7.8;

export function EditorPane({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { editorRef, cursorRef } = useShell();
  const contentRef = useRef<HTMLDivElement>(null);
  const lineHighlightRef = useRef<HTMLDivElement>(null);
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

  return (
    <div className="relative flex min-h-0 flex-1">
      <div
        ref={editorRef}
        id="editor"
        tabIndex={0}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="relative min-w-0 flex-1 overflow-x-hidden overflow-y-auto focus-visible:-outline-offset-2"
      >
        <div className="relative flex min-h-full">
          <div
            aria-hidden
            className="sticky left-0 hidden w-14 shrink-0 bg-editor pr-4 text-right font-mono text-xs text-muted select-none md:block"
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
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-6 border-y border-line opacity-0 transition-opacity md:block"
          />

          <div ref={contentRef} className="relative min-w-0 flex-1">
            {children}
          </div>
        </div>
      </div>

      <Minimap lineCount={lineCount} />
    </div>
  );
}
