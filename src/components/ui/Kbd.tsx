import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        'inline-flex h-[22px] min-w-[22px] items-center justify-center rounded border border-line bg-raised px-[5px] font-mono text-xs leading-none text-fg',
        className,
      )}
    >
      {children}
    </kbd>
  );
}
