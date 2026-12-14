import type { Metadata } from 'next';
import Link from 'next/link';
import { VscWarning } from 'react-icons/vsc';

export const metadata: Metadata = { title: 'File not found' };

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-6 text-center">
      <VscWarning className="size-12 text-syn-type" aria-hidden />
      <div className="space-y-2">
        <h1 className="text-xl font-medium text-fg-strong">The file could not be found</h1>
        <p className="font-mono text-sm text-muted">
          Error: ENOENT: no such file or directory (404)
        </p>
      </div>
      <Link
        href="/"
        className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-transform hover:-translate-y-0.5"
      >
        Open home.tsx
      </Link>
    </section>
  );
}
