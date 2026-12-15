'use client';

import { motion } from 'motion/react';

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

export function SplitText({ text, className, delay = 0, stagger = 0.035 }: SplitTextProps) {
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-flex overflow-hidden pb-[0.12em]">
        {Array.from(text).map((char, i) => (
          <motion.span
            key={i}
            data-text={char}
            className="inline-block whitespace-pre before:content-[attr(data-text)]"
            initial={{ y: '110%', rotate: 6 }}
            animate={{ y: '0%', rotate: 0 }}
            transition={{ duration: 0.8, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </span>
    </span>
  );
}
