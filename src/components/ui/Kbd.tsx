import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        'inline-flex h-[18px] items-center rounded border border-line bg-sidebar px-1.5 font-mono text-[10px] leading-none text-muted',
        className,
      )}
    >
      {children}
    </kbd>
  );
}
