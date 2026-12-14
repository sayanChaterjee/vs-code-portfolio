'use client';

import { AnimatePresence, motion } from 'motion/react';
import { VscInfo } from 'react-icons/vsc';

import { useShell } from './ShellProvider';

export function Toast() {
  const { toast } = useShell();

  return (
    <div aria-live="polite" className="pointer-events-none fixed right-4 bottom-10 z-50">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 500, damping: 32 }}
            className="flex items-center gap-2 rounded-lg border border-line bg-sidebar px-4 py-3 text-sm text-fg shadow-xl"
          >
            <VscInfo className="shrink-0 text-accent" aria-hidden />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
