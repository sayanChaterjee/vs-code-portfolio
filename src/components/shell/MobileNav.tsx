'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { VscAccount, VscCode, VscExtensions, VscHome, VscMail } from 'react-icons/vsc';

import { cn } from '@/lib/cn';

const items = [
  { label: 'Home', href: '/', Icon: VscHome },
  { label: 'Projects', href: '/projects', Icon: VscCode },
  { label: 'Skills', href: '/skills', Icon: VscExtensions },
  { label: 'About', href: '/about', Icon: VscAccount },
  { label: 'Contact', href: '/contact', Icon: VscMail },
] as const;

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Pages"
      className="z-30 grid shrink-0 grid-cols-5 border-t border-line bg-deep pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {items.map(({ label, href, Icon }) => {
        const current = pathname === href;
        const active = current || (href !== '/' && pathname.startsWith(`${href}/`));
        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? 'page' : undefined}
            className={cn(
              'flex h-[60px] flex-col items-center justify-center gap-1 text-xs transition-colors',
              active ? 'text-fg' : 'text-muted',
            )}
          >
            <Icon size={20} aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
