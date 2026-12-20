'use client';

import { motion } from 'motion/react';
import type { CSSProperties } from 'react';

import { useShell } from '@/components/shell/ShellProvider';
import type { Measurement } from '@/content/measured';
import { cn } from '@/lib/cn';
import { ease } from '@/lib/motion';

const widest = (items: readonly Measurement[]) =>
  Math.max(...items.flatMap((item) => [item.beforeText.length, item.afterText.length]));

function DiffLine({
  kind,
  text,
  share,
  delay,
}: {
  kind: 'before' | 'after';
  text: string;
  share: number;
  delay: number;
}) {
  const { editorRef } = useShell();
  const after = kind === 'after';
  return (
    <div
      className={cn(
        'flex h-7 items-center px-4 font-mono text-sm',
        after ? 'bg-added-bg' : 'bg-removed-bg',
      )}
    >
      <span aria-hidden className={cn('w-6 shrink-0', after ? 'text-added' : 'text-removed')}>
        {after ? '+' : '-'}
      </span>
      <span className="sr-only">{after ? 'After: ' : 'Before: '}</span>
      <span className="w-[calc(var(--own)*1ch+1.25rem)] shrink-0 whitespace-nowrap tabular-nums @2xl:w-[calc(var(--all)*1ch+1.5rem)]">
        {text}
      </span>
      <div aria-hidden className="min-w-0 flex-1">
        <motion.div
          className={cn(
            'h-2 min-w-0.5 origin-left rounded-[2px]',
            after ? 'bg-added' : 'bg-removed',
          )}
          style={{ width: `${share * 100}%` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ root: editorRef, once: true }}
          transition={{ duration: 0.5, delay, ease }}
        />
      </div>
    </div>
  );
}

interface MeasuredDiffProps {
  title: string;
  items: readonly Measurement[];
}

export function MeasuredDiff({ title, items }: MeasuredDiffProps) {
  return (
    <section
      aria-label="Measured before and after"
      className="@container overflow-hidden rounded-xl border border-line bg-card"
      style={{ '--all': widest(items) } as CSSProperties}
    >
      <header className="flex h-11 items-center justify-between gap-4 border-b border-line px-4 @2xl:px-5">
        <span className="font-mono text-[13px]">{title}</span>
        <span className="text-[13px] text-muted">
          Before and after<span className="hidden @md:inline">, bars to scale</span>
        </span>
      </header>
      <ul className="divide-y divide-line">
        {items.map((item, i) => {
          const max = Math.max(item.before, item.after);
          return (
            <li
              key={item.label}
              className="grid py-3 @2xl:grid-cols-[264px_minmax(0,1fr)] @2xl:items-center"
              style={{ '--own': widest([item]) } as CSSProperties}
            >
              <div className="flex items-baseline justify-between gap-4 px-4 pb-2 @2xl:block @2xl:pr-4 @2xl:pb-0 @2xl:pl-5">
                <p className="text-sm leading-6 @2xl:text-base">{item.label}</p>
                <p className="shrink-0 text-[13px] leading-5 text-muted">{item.note}</p>
              </div>
              <div className="min-w-0">
                <DiffLine
                  kind="before"
                  text={item.beforeText}
                  share={item.before / max}
                  delay={0.1 + i * 0.06}
                />
                <DiffLine
                  kind="after"
                  text={item.afterText}
                  share={item.after / max}
                  delay={0.25 + i * 0.06}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
