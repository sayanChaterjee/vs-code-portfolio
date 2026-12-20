import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Play } from 'next/font/google';
import type { ReactNode } from 'react';

import { Shell } from '@/components/shell/Shell';
import { profile, siteUrl } from '@/content/profile';
import { themeInitScript } from '@/lib/theme';

import './globals.css';

const play = Play({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-play',
  display: 'swap',
});
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const description = `${profile.name} (${profile.handle}) — ${profile.role} from ${profile.location}. ${profile.tagline}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} | ${profile.handle}`, template: `%s | ${profile.name}` },
  description,
  applicationName: `${profile.handle} portfolio`,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    'Sayan Chatterjee',
    'devch',
    'full stack developer',
    'distributed systems',
    'AI engineer',
    'portfolio',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: profile.name,
    title: `${profile.name} — ${profile.role}`,
    description,
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image', title: `${profile.name} — ${profile.role}`, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0f0f10',
  colorScheme: 'dark light',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="midnight"
      className={`${play.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
