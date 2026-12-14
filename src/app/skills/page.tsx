import type { Metadata } from 'next';

import { Skills } from '@/components/views/Skills';

export const metadata: Metadata = {
  title: 'Skills',
  description: 'Languages, frameworks and tools Sayan Chatterjee works with.',
  alternates: { canonical: '/skills' },
};

export default function SkillsPage() {
  return <Skills />;
}
