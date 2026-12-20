const base =
  'inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-[18px] text-[15px] whitespace-nowrap transition-colors';

export const button = {
  primary: `${base} border-transparent bg-primary text-primary-fg hover:bg-primary/85`,
  secondary: `${base} border-line bg-raised text-fg hover:border-line-strong`,
} as const;
