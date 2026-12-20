'use client';

import { VscCopy, VscMail } from 'react-icons/vsc';

import { Page, PageHeading } from '@/components/ui/Page';
import { profile } from '@/content/profile';
import { button } from '@/lib/button';
import { useCopyEmail } from '@/lib/useCopyEmail';

const socials = [
  { property: 'email', label: profile.email, href: `mailto:${profile.email}` },
  { property: 'github', label: `@${profile.github.username}`, href: profile.github.url },
  { property: 'linkedin', label: 'sayan-chatterjee-devch', href: profile.linkedin },
  { property: 'leetcode', label: `@${profile.leetcode.username}`, href: profile.leetcode.url },
] as const;

export function Contact() {
  const copyEmail = useCopyEmail();

  return (
    <Page>
      <PageHeading
        title="Let’s talk"
        description="Have a project, a role, or a hackathon idea? I’m always open to new opportunities and connections."
      />

      <div className="flex flex-wrap gap-2 md:gap-3">
        <a href={`mailto:${profile.email}`} className={button.primary}>
          <VscMail aria-hidden /> Send an email
        </a>
        <button type="button" onClick={copyEmail} className={button.secondary}>
          <VscCopy aria-hidden /> Copy address
        </button>
      </div>

      <div className="mt-10 overflow-hidden rounded-xl border border-line bg-card md:mt-12">
        <p className="flex h-11 items-center border-b border-line px-4 font-mono text-[13px] md:px-5">
          contact.css
        </p>
        <div className="px-4 py-5 font-mono text-sm leading-8 md:px-5 md:text-base md:leading-9">
          <p>
            <span className="text-syn-type">.socials</span>{' '}
            <span className="text-syn-punct">{'{'}</span>
          </p>
          <ul className="pl-4 md:pl-8">
            {socials.map((social) => (
              <li key={social.property} className="flex flex-wrap max-md:mb-2 max-md:leading-6">
                <span className="mr-2 text-syn-fn">
                  {social.property}
                  <span className="text-syn-punct">:</span>
                </span>
                <span className="min-w-0 wrap-anywhere">
                  <a
                    href={social.href}
                    target={social.property === 'email' ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="text-syn-string underline-offset-4 hover:underline"
                  >
                    &quot;{social.label}&quot;
                  </a>
                  <span className="text-syn-punct">;</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="text-syn-punct">{'}'}</p>
        </div>
      </div>
    </Page>
  );
}
