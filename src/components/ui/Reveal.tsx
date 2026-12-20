'use client';

import { motion, type HTMLMotionProps } from 'motion/react';

import { useShell } from '@/components/shell/ShellProvider';
import { ease } from '@/lib/motion';

export function Reveal({ children, ...props }: HTMLMotionProps<'div'>) {
  const { editorRef } = useShell();
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ root: editorRef, once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.45, ease }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
