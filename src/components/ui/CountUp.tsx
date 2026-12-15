'use client';

import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';

import { useShell } from '@/components/shell/ShellProvider';

interface CountUpProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

const format = (n: number, decimals: number) =>
  n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export function CountUp({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.6,
}: CountUpProps) {
  const { editorRef } = useShell();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { root: editorRef, once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const final = `${prefix}${format(value, decimals)}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduce) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        el.dataset.text = `${prefix}${format(n, decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, decimals, prefix, suffix, duration]);

  return (
    <span className="tabular-nums">
      <span ref={ref} aria-hidden data-text={final} className="before:content-[attr(data-text)]" />
      <span className="sr-only">{final}</span>
    </span>
  );
}
