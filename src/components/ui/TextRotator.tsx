'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

interface TextRotatorProps {
  words: readonly string[];
  interval?: number;
  className?: string;
}

export function TextRotator({ words, interval = 2600, className }: TextRotatorProps) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || words.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval, reduce]);

  return (
    <span className={className} aria-live="off">
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden className="relative inline-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={words[index]}
            data-text={words[index]}
            className="inline-block whitespace-nowrap before:content-[attr(data-text)]"
            initial={{ y: '60%', opacity: 0, filter: 'blur(6px)' }}
            animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: '-60%', opacity: 0, filter: 'blur(6px)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
      </span>
    </span>
  );
}
