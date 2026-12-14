import type { Metadata } from 'next';

import { Resume } from '@/components/views/Resume';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Resume of Sayan Chatterjee: education, experience, projects and achievements.',
  alternates: { canonical: '/resume' },
};

export default function ResumePage() {
  return <Resume />;
}
