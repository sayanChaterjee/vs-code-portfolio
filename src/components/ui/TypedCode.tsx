'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';

import { cn } from '@/lib/cn';
import { useOverflowsX } from '@/lib/useOverflowsX';

export type TokenKind =
  'keyword' | 'string' | 'fn' | 'var' | 'type' | 'num' | 'punct' | 'comment' | 'plain';
export type Token = readonly [TokenKind, string];

const tokenClass: Record<TokenKind, string> = {
  keyword: 'text-syn-keyword',
  string: 'text-syn-string',
  fn: 'text-syn-fn',
  var: 'text-syn-var',
  type: 'text-syn-type',
  num: 'text-syn-num',
  punct: 'text-syn-punct',
  comment: 'text-syn-comment italic',
  plain: 'text-fg',
};

function computeTokenStarts(lines: TypedCodeProps['lines']): number[][] {
  let offset = 0;
  return lines.map((line) => {
    const starts = line.map(([, text]) => {
      const start = offset;
      offset += text.length;
      return start;
    });
    offset += 1;
    return starts;
  });
}

interface TypedCodeProps {
  lines: readonly (readonly Token[])[];
  label: string;
  speed?: number;
  startDelay?: number;
  className?: string;
}

export function TypedCode({
  lines,
  label,
  speed = 2,
  startDelay = 500,
  className,
}: TypedCodeProps) {
  const total = useMemo(
    () =>
      lines.reduce((sum, line) => sum + line.reduce((n, [, text]) => n + text.length, 0) + 1, 0),
    [lines],
  );
  const ref = useRef<HTMLPreElement>(null);
  const scrollable = useOverflowsX(ref);
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    let interval: number | undefined;
    const start = window.setTimeout(
      () => {
        interval = window.setInterval(() => {
          setTyped((n) => {
            const next = reduce ? total : n + speed;
            if (next >= total) window.clearInterval(interval);
            return Math.min(next, total);
          });
        }, 16);
      },
      reduce ? 0 : startDelay,
    );
    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [total, speed, startDelay, reduce]);

  const lineLengths = lines.map((line) => line.reduce((n, [, text]) => n + text.length, 0));

  let caretLine = lines.length - 1;
  let caretCol = lineLengths[caretLine] ?? 0;
  for (let i = 0, left = typed; i < lines.length; i++) {
    const length = lineLengths[i] ?? 0;
    if (left <= length) {
      caretLine = i;
      caretCol = left;
      break;
    }
    left -= length + 1;
  }

  const tokenStarts = useMemo(() => computeTokenStarts(lines), [lines]);

  return (
    <pre
      ref={ref}
      {...(scrollable && { tabIndex: 0, role: 'region', 'aria-label': label })}
      className={cn('font-mono text-[13px] leading-6 focus-visible:-outline-offset-2', className)}
    >
      <code>
        {lines.map((line, li) => {
          const nodes = line.map(([kind, text], ti) => {
            const start = tokenStarts[li]?.[ti] ?? 0;
            const shown = Math.max(0, Math.min(text.length, typed - start));
            return (
              <span key={ti} className={tokenClass[kind]}>
                {text.slice(0, shown)}
                <span className="opacity-0">{text.slice(shown)}</span>
              </span>
            );
          });
          return (
            <div key={li} className="flex">
              <span
                aria-hidden
                className={cn(
                  'w-8 shrink-0 pr-4 text-right select-none',
                  li === caretLine ? 'text-fg' : 'text-syn-comment',
                )}
              >
                {li + 1}
              </span>
              <span className="relative min-w-0 whitespace-pre">
                {nodes}
                {li === caretLine && (
                  <span
                    aria-hidden
                    className="absolute top-1 h-4 w-[2px] animate-blink bg-accent"
                    style={{ left: `${caretCol}ch` }}
                  />
                )}
              </span>
            </div>
          );
        })}
      </code>
    </pre>
  );
}
