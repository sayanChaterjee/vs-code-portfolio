'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { useState } from 'react';
import { VscCloudDownload, VscLinkExternal, VscMail, VscMortarBoard } from 'react-icons/vsc';

import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { achievements, education, experience, profile, resume } from '@/content/profile';
import { cn } from '@/lib/cn';
import { driveLinks } from '@/lib/drive';

const links = driveLinks(resume.driveUrl);

function PaperSkeleton({ shimmer }: { shimmer: boolean }) {
  const rows = [70, 45, 0, 30, 92, 88, 64, 0, 30, 95, 90, 82, 58, 0, 30, 86, 93, 72];
  return (
    <div aria-hidden className="absolute inset-0 bg-white p-[8%]">
      <div className="mx-auto mb-[6%] h-[3%] w-1/2 rounded bg-neutral-200" />
      {rows.map((width, i) => (
        <div
          key={i}
          className={cn(
            'mb-[2.6%] h-[1.4%] rounded bg-neutral-200',
            width === 30 && 'bg-neutral-300',
          )}
          style={{ width: `${width}%`, opacity: width === 0 ? 0 : 1 }}
        />
      ))}
      {shimmer && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent"
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
    </div>
  );
}

function Viewer() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-sidebar shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)]">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2">
        <Image src="/logos/pdf_icon.svg" alt="" width={16} height={16} />
        <span className="min-w-0 flex-1 truncate font-mono text-xs text-fg">{resume.fileName}</span>
        {links && (
          <>
            <a
              href={links.view}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open resume in Google Drive"
              className="rounded-md p-1.5 text-muted transition-colors hover:bg-hover hover:text-fg"
            >
              <VscLinkExternal aria-hidden />
            </a>
            <a
              href={links.download}
              aria-label="Download resume"
              className="rounded-md p-1.5 text-muted transition-colors hover:bg-hover hover:text-fg"
            >
              <VscCloudDownload aria-hidden />
            </a>
          </>
        )}
      </div>

      <div className="bg-hover/60 p-3 md:p-6">
        <div className="relative mx-auto aspect-[1/1.414] w-full max-w-[44rem] overflow-hidden rounded-sm shadow-xl">
          {links ? (
            <>
              {!loaded && <PaperSkeleton shimmer />}
              <iframe
                src={links.preview}
                title={`${profile.name} resume preview`}
                loading="lazy"
                onLoad={() => setLoaded(true)}
                sandbox="allow-scripts allow-same-origin allow-popups"
                referrerPolicy="no-referrer"
                className={cn(
                  'absolute inset-0 size-full bg-white transition-opacity duration-500',
                  loaded ? 'opacity-100' : 'opacity-0',
                )}
              />
            </>
          ) : (
            <>
              <PaperSkeleton shimmer={false} />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white/70 p-6 text-center backdrop-blur-[2px]">
                <p className="max-w-xs text-sm font-medium text-neutral-700">
                  The resume preview is on its way. Email me for a copy in the meantime.
                </p>
                <a
                  href={`mailto:${profile.email}?subject=Resume%20request`}
                  className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white"
                >
                  <VscMail aria-hidden /> Request resume
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function Resume() {
  return (
    <article className="@container mx-auto max-w-6xl px-6 py-14 md:px-12 md:py-20">
      <SectionHeading
        eyebrow="%PDF-1.7"
        title="Resume"
        description="One page: education, experience, projects and achievements."
      />

      {links && (
        <Reveal className="-mt-4 mb-8 flex flex-wrap gap-2">
          <a
            href={links.download}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-fg transition-transform hover:-translate-y-0.5"
          >
            <VscCloudDownload aria-hidden /> Download PDF
          </a>
          <a
            href={links.view}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:bg-hover"
          >
            Open in Drive <VscLinkExternal aria-hidden />
          </a>
        </Reveal>
      )}

      <div className="grid items-start gap-8 @4xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Reveal>
          <Viewer />
        </Reveal>

        <aside className="space-y-4 @4xl:sticky @4xl:top-6">
          <Reveal delay={0.05} className="rounded-xl border border-line p-5">
            <p className="mb-3 font-mono text-[11px] tracking-wider text-muted uppercase">
              Education
            </p>
            <div className="flex gap-3">
              <VscMortarBoard className="mt-0.5 shrink-0 text-accent" size={18} aria-hidden />
              <div>
                <p className="text-sm font-medium text-fg-strong">{education.school}</p>
                <p className="text-sm text-muted">{education.degree}</p>
                <p className="mt-1 font-mono text-[11px] text-muted">
                  {education.period} · {education.grade}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="rounded-xl border border-line p-5">
            <p className="mb-3 font-mono text-[11px] tracking-wider text-muted uppercase">
              Experience
            </p>
            <ul className="space-y-3">
              {experience.map((item) => (
                <li key={item.role}>
                  <p className="text-sm font-medium text-fg-strong">{item.role}</p>
                  <p className="text-sm text-muted">{item.organization}</p>
                  <p className="font-mono text-[11px] text-muted">{item.period}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="rounded-xl border border-line p-5">
            <p className="mb-3 font-mono text-[11px] tracking-wider text-muted uppercase">
              Highlights
            </p>
            <ul className="space-y-2">
              {achievements.slice(0, 4).map((item) => (
                <li key={item.title} className="text-sm">
                  <span className="font-medium text-fg-strong">{item.title}</span>
                  <span className="text-muted"> · {item.detail}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </aside>
      </div>
    </article>
  );
}
