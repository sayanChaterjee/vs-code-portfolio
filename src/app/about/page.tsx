import type { Metadata } from 'next';

import { About } from '@/components/views/About';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Sayan Chatterjee: experience, education, achievements and focus areas.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return <About />;
}
