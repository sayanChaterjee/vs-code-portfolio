'use client';

import { useState } from 'react';
import { VscLinkExternal } from 'react-icons/vsc';

import { DemoFrame } from '@/components/ui/DemoFrame';
import { Lightbox } from '@/components/ui/Lightbox';
import { Page, PageHeading } from '@/components/ui/Page';
import { ProjectLinks } from '@/components/ui/ProjectLinks';
import { findCaseStudy } from '@/content/caseStudies';
import { profile } from '@/content/profile';
import type { Project } from '@/content/projects';
import { lightboxItems } from '@/lib/projectMedia';

function ProjectEntry({ project, first }: { project: Project; first: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const meta = [project.period, project.status?.toLowerCase()].filter(Boolean).join(', ');

  return (
    <>
      <div className="grid items-start gap-x-10 gap-y-6 @3xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <DemoFrame project={project} onOpen={() => setOpen(0)} priority={first} />
        <div>
          <h2 className="text-[34px] leading-10">{project.name}</h2>
          <p className="mt-1 text-sm leading-5 text-muted">{meta}</p>
          <p className="mt-4 text-[17px] leading-[26px] text-pretty">{project.tagline}</p>
          <div className="mt-6">
            <ProjectLinks project={project} caseStudy={findCaseStudy(project.slug) !== undefined} />
          </div>
          <p className="mt-6 font-mono text-[13px] leading-[22px] text-muted">
            <span className="sr-only">Built with </span>
            {project.stack.join(', ')}
          </p>
        </div>
      </div>
      <ul className="mt-8 gap-x-10 @3xl:grid @3xl:grid-cols-2">
        {project.points.map((point) => (
          <li
            key={point}
            className="border-t border-line py-3 text-[15px] leading-[23px] text-pretty text-sub"
          >
            {point}
          </li>
        ))}
      </ul>
      <Lightbox items={lightboxItems(project)} index={open} onIndexChange={setOpen} />
    </>
  );
}

export function Projects({ projects }: { projects: readonly Project[] }) {
  return (
    <Page>
      <PageHeading
        title="Projects"
        description="Systems I've designed end to end: measured, load-tested and live."
      />
      <ul className="space-y-12 md:space-y-16">
        {projects.map((project, i) => (
          <li
            key={project.slug}
            className="not-first:border-t not-first:border-line not-first:pt-12 md:not-first:pt-16"
          >
            <ProjectEntry project={project} first={i === 0} />
          </li>
        ))}
      </ul>
      <p className="mt-12 border-t border-line pt-6">
        <a
          href={`${profile.github.url}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[15px] text-accent hover:underline"
        >
          More on GitHub <VscLinkExternal aria-hidden />
        </a>
      </p>
    </Page>
  );
}
