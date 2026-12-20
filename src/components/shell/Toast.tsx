'use client';

import { AnimatePresence, motion } from 'motion/react';
import { VscInfo } from 'react-icons/vsc';

import { ease } from '@/lib/motion';
import { useShell } from './ShellProvider';

export function Toast() {
  const { toast } = useShell();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-20 z-50 md:bottom-10"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3, ease }}
            className="flex items-center gap-2 rounded-lg border border-line-strong bg-card px-4 py-3 text-sm"
          >
            <VscInfo className="shrink-0 text-accent" aria-hidden />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
