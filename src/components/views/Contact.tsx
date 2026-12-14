'use client';

import { motion } from 'motion/react';
import { VscCopy, VscMail } from 'react-icons/vsc';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { profile } from '@/content/profile';
import { useCopyEmail } from '@/lib/useCopyEmail';

const socials = [
  { property: 'email', label: profile.email, href: `mailto:${profile.email}` },
  { property: 'github', label: `@${profile.github.username}`, href: profile.github.url },
  { property: 'linkedin', label: 'sayan-chatterjee-devch', href: profile.linkedin },
  { property: 'leetcode', label: `@${profile.leetcode.username}`, href: profile.leetcode.url },
] as const;

const line = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Contact() {
  const copyEmail = useCopyEmail();

  return (
    <article className="mx-auto max-w-5xl px-6 py-14 md:px-12 md:py-20">
      <SectionHeading
        eyebrow="/* contact.css */"
        title="Let’s talk"
        description="Have a project, a role, or a hackathon idea? I’m always open to new opportunities and connections."
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-sidebar">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-xs text-muted">
          <span>contact.css</span>
          <span>CSS</span>
        </div>
        <motion.pre
          className="overflow-x-auto p-5 font-mono text-[13px] leading-7 md:p-7 md:text-[15px] md:leading-8"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } } }}
        >
          <code>
            <motion.span variants={line} className="block">
              <span className="text-syn-type">.socials</span>{' '}
              <span className="text-syn-punct">{'{'}</span>
            </motion.span>
            {socials.map((social) => (
              <motion.span key={social.property} variants={line} className="block pl-6">
                <span className="text-syn-fn">{social.property}</span>
                <span className="text-syn-punct">: </span>
                <a
                  href={social.href}
                  target={social.property === 'email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="text-syn-string decoration-syn-string/40 underline-offset-4 transition-colors hover:underline hover:decoration-syn-string"
                >
                  &quot;{social.label}&quot;
                </a>
                <span className="text-syn-punct">;</span>
              </motion.span>
            ))}
            <motion.span variants={line} className="block">
              <span className="text-syn-punct">{'}'}</span>
            </motion.span>
          </code>
        </motion.pre>
      </div>

      <motion.div
        className="mt-8 flex flex-wrap gap-3"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        <a
          href={`mailto:${profile.email}`}
          className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition-transform hover:-translate-y-0.5"
        >
          <VscMail aria-hidden /> Send an email
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:bg-hover"
        >
          <VscCopy aria-hidden /> Copy address
        </button>
      </motion.div>
    </article>
  );
}
