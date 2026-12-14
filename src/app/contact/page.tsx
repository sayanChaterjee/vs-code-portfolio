import type { Metadata } from 'next';

import { Contact } from '@/components/views/Contact';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Sayan Chatterjee by email, GitHub or LinkedIn.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return <Contact />;
}
