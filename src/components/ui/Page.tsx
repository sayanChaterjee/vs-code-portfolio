import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

export function Page({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <article
      className={cn(
        '@container mx-auto w-full max-w-[1120px] px-5 pt-9 pb-20 md:pt-14 md:pr-16 md:pl-8',
        className,
      )}
    >
      {children}
    </article>
  );
}

export function PageHeading({ title, description }: { title: string; description?: ReactNode }) {
  return (
    <header className="mb-10 md:mb-12">
      <h1 className="text-[44px] leading-[1.08] tracking-[-0.02em] text-balance md:text-[56px]">
        {title}
      </h1>
      {description && (
        <p className="mt-3 max-w-[680px] text-[17px] leading-[1.53] text-pretty text-sub md:text-[19px]">
          {description}
        </p>
      )}
    </header>
  );
}

export function Row({
  label,
  as: Label = 'h2',
  id,
  marker,
  children,
}: {
  label: ReactNode;
  as?: 'h2' | 'h3' | 'p';
  id?: string;
  marker?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-x-8 gap-y-3 border-t border-line py-[22px] @3xl:grid-cols-[216px_minmax(0,1fr)]">
      <Label
        id={id}
        className={cn(
          'scroll-mt-8 text-base leading-6 text-sub',
          marker && "before:font-mono before:text-muted before:content-['##_']",
        )}
      >
        {label}
      </Label>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
