import type { Metadata } from 'next';
import Link from 'next/link';

import { Page, PageHeading } from '@/components/ui/Page';
import { button } from '@/lib/button';

export const metadata: Metadata = { title: 'File not found' };

export default function NotFound() {
  return (
    <Page>
      <PageHeading
        title="The file could not be found"
        description="Error: ENOENT: no such file or directory (404)"
      />
      <Link href="/" className={button.primary}>
        Open home.tsx
      </Link>
    </Page>
  );
}
