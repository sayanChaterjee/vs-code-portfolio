'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import { VscCloudDownload, VscLinkExternal, VscMail } from 'react-icons/vsc';

import { Page, PageHeading } from '@/components/ui/Page';
import { achievements, education, experience, profile, resume } from '@/content/profile';
import { button } from '@/lib/button';
import { cn } from '@/lib/cn';
import { driveLinks } from '@/lib/drive';

const links = driveLinks(resume.driveUrl);

const skeletonRows = [70, 45, 0, 30, 92, 88, 64, 0, 30, 95, 90, 82, 58, 0, 30, 86, 93, 72];

function PaperSkeleton() {
  return (
    <div aria-hidden className="absolute inset-0 bg-white p-[8%]">
      <div className="mx-auto mb-[6%] h-[3%] w-1/2 rounded bg-neutral-200" />
      {skeletonRows.map((width, i) => (
        <div
          key={i}
          className="mb-[2.6%] h-[1.4%] rounded bg-neutral-200"
          style={{ width: `${width}%`, opacity: width === 0 ? 0 : 1 }}
        />
      ))}
    </div>
  );
}

function Viewer() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-card">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2">
        <Image src="/logos/pdf_icon.svg" alt="" width={16} height={16} />
        <span className="min-w-0 flex-1 truncate font-mono text-[13px]">{resume.fileName}</span>
        {links && (
          <>
            <a
              href={links.view}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open resume in Google Drive"
              className="rounded-md p-1.5 text-sub transition-colors hover:bg-raised hover:text-fg"
            >
              <VscLinkExternal aria-hidden />
            </a>
            <a
              href={links.download}
              aria-label="Download resume"
              className="rounded-md p-1.5 text-sub transition-colors hover:bg-raised hover:text-fg"
            >
              <VscCloudDownload aria-hidden />
            </a>
          </>
        )}
      </div>

      <div className="p-3 md:p-6">
        <div className="relative mx-auto aspect-[1/1.414] w-full max-w-[44rem] overflow-hidden rounded-sm">
          {links ? (
            <>
              {!loaded && <PaperSkeleton />}
              <iframe
                src={links.preview}
                title={`${profile.name} resume preview`}
                loading="lazy"
                onLoad={() => setLoaded(true)}
                sandbox="allow-scripts allow-same-origin allow-popups"
                referrerPolicy="no-referrer"
                className={cn(
                  'absolute inset-0 size-full bg-white transition-opacity duration-300',
                  loaded ? 'opacity-100' : 'opacity-0',
                )}
              />
            </>
          ) : (
            <>
              <PaperSkeleton />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white/85 p-6 text-center">
                <p className="max-w-xs text-sm text-neutral-700">
                  The resume preview is on its way. Email me for a copy in the meantime.
                </p>
                <a
                  href={`mailto:${profile.email}?subject=Resume%20request`}
                  className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white"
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

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-5">
      <h2 className="mb-3 text-sm leading-5 text-muted">{title}</h2>
      {children}
    </section>
  );
}

export function Resume() {
  return (
    <Page>
      <PageHeading
        title="Resume"
        description="One page: education, experience, projects and achievements."
      />

      {links && (
        <div className="-mt-4 mb-10 flex flex-wrap gap-2 md:gap-3">
          <a href={links.download} className={button.primary}>
            <VscCloudDownload aria-hidden /> Download PDF
          </a>
          <a
            href={links.view}
            target="_blank"
            rel="noopener noreferrer"
            className={button.secondary}
          >
            Open in Drive <VscLinkExternal aria-hidden />
          </a>
        </div>
      )}

      <div className="grid items-start gap-10 @3xl:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
        <Viewer />

        <aside className="text-[15px] leading-6 text-sub">
          <Section title="Education">
            <p className="text-fg">{education.school}</p>
            <p>{education.degree}</p>
            <p className="text-sm text-muted">
              {education.period} · {education.grade}
            </p>
          </Section>
          <Section title="Experience">
            <ul className="space-y-4">
              {experience.map((item) => (
                <li key={item.role}>
                  <p className="text-fg">{item.role}</p>
                  <p>{item.organization}</p>
                  <p className="text-sm text-muted">{item.period}</p>
                </li>
              ))}
            </ul>
          </Section>
          <Section title="Highlights">
            <ul className="space-y-3">
              {achievements.slice(0, 4).map((item) => (
                <li key={item.title}>
                  <p className="text-fg">{item.title}</p>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
          </Section>
        </aside>
      </div>
    </Page>
  );
}
