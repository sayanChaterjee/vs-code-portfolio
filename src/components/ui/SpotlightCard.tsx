'use client';

import type { HTMLAttributes, PointerEvent } from 'react';

import { cn } from '@/lib/cn';

export function SpotlightCard({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <div onPointerMove={onPointerMove} className={cn('spotlight rounded-xl', className)} {...props}>
      {children}
    </div>
  );
}
