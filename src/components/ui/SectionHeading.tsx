import type { ReactNode } from 'react';

import { SplitText } from './SplitText';

interface SectionHeadingProps {
  eyebrow: ReactNode;
  title: string;
  description?: ReactNode;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <header className="mb-12">
      <p className="mb-3 font-mono text-xs text-syn-var">{eyebrow}</p>
      <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-none font-semibold tracking-[-0.015em] text-fg-strong">
        <SplitText text={title} stagger={0.025} />
      </h1>
      {description && (
        <p className="mt-5 max-w-2xl text-base text-muted md:text-lg">{description}</p>
      )}
    </header>
  );
}
