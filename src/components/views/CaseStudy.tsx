'use client';

import { motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useState, type MouseEvent } from 'react';
import { VscArrowLeft, VscArrowRight } from 'react-icons/vsc';

import { ArchitectureDiagram } from '@/components/case-study/ArchitectureDiagram';
import {
  Contest,
  Decisions,
  Flow,
  Incidents,
  Metrics,
  NextSteps,
  Resilience,
  Results,
  SectionTitle,
} from '@/components/case-study/Sections';
import { useShell } from '@/components/shell/ShellProvider';
import { DemoFrame } from '@/components/ui/DemoFrame';
import { Lightbox } from '@/components/ui/Lightbox';
import { Page, PageHeading } from '@/components/ui/Page';
import { ProjectLinks } from '@/components/ui/ProjectLinks';
import { Reveal } from '@/components/ui/Reveal';
import type { CaseStudy as Study } from '@/content/caseStudies';
import type { Project } from '@/content/projects';
import { cn } from '@/lib/cn';
import { quick } from '@/lib/motion';
import { lightboxItems } from '@/lib/projectMedia';

const allSections = [
  { id: 'context', title: 'Context' },
  { id: 'architecture', title: 'Architecture' },
  { id: 'decisions', title: 'Key decisions' },
  { id: 'results', title: 'Results' },
  { id: 'resilience', title: 'Failure testing' },
  { id: 'contest', title: 'Running a contest' },
  { id: 'incidents', title: 'What broke' },
  { id: 'next', title: 'What’s next' },
] as const;

type Section = (typeof allSections)[number];
type SectionId = Section['id'];

const contestless = allSections.filter((section) => section.id !== 'contest');

function useActiveSection(sections: readonly Section[]): SectionId {
  const { editorRef } = useShell();
  const [active, setActive] = useState<SectionId>('context');

  useEffect(() => {
    const root = editorRef.current;
    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id as SectionId);
      },
      { root, rootMargin: '0px 0px -70% 0px' },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [editorRef, sections]);

  return active;
}

function Outline({ sections }: { sections: readonly Section[] }) {
  const active = useActiveSection(sections);
  const reduce = useReducedMotion();

  const jump = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <nav aria-label="Outline" className="sticky top-8">
      <p className="mb-3 text-[13px] text-muted">Outline</p>
      <ul className="border-l border-line">
        {sections.map((section) => {
          const current = active === section.id;
          return (
            <li key={section.id} className="relative">
              {current && (
                <motion.span
                  layoutId="outline-indicator"
                  className="absolute top-0 bottom-0 -left-px w-px bg-accent"
                  transition={quick}
                />
              )}
              <a
                href={`#${section.id}`}
                onClick={(event) => jump(event, section.id)}
                aria-current={current ? 'location' : undefined}
                className={cn(
                  'block py-1.5 pl-4 text-sm transition-colors',
                  current ? 'text-fg' : 'text-muted hover:text-fg',
                )}
              >
                {section.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm leading-5 text-muted">{label}</dt>
      <dd className="text-[15px] leading-6">{value}</dd>
    </div>
  );
}

interface CaseStudyProps {
  study: Study;
  project: Project;
  sibling?: { slug: string; name: string; file: string };
}

export function CaseStudy({ study, project, sibling }: CaseStudyProps) {
  const [open, setOpen] = useState<number | null>(null);
  const items = lightboxItems(project);
  const sections: readonly Section[] = study.contest ? allSections : contestless;

  return (
    <Page>
      <Link
        href="/projects"
        className="mb-6 inline-flex items-center gap-2 text-sm text-sub transition-colors hover:text-fg"
      >
        <VscArrowLeft aria-hidden /> All projects
      </Link>

      <PageHeading title={project.name} description={study.summary} />

      <div className="grid items-start gap-x-10 gap-y-8 @3xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <DemoFrame project={project} onOpen={() => setOpen(0)} autoplay />
        <div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
            <Meta label="Role" value={study.role} />
            <Meta label="Timeline" value={study.timeline} />
            <Meta label="Status" value={project.status ?? 'Live'} />
            <Meta label="Scope" value={study.scope} />
          </dl>
          <p className="mt-6 font-mono text-[13px] leading-[22px] text-muted">
            <span className="sr-only">Built with </span>
            {project.stack.join(', ')}
          </p>
          <div className="mt-6">
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>

      <div className="mt-12">
        <Metrics metrics={study.metrics} />
      </div>

      <div className="mt-16 grid grid-cols-1 gap-10 @[60rem]:grid-cols-[9.5rem_minmax(0,1fr)]">
        <aside className="hidden @[60rem]:block">
          <Outline sections={sections} />
        </aside>

        <div className="min-w-0 space-y-20">
          <section aria-labelledby="context">
            <SectionTitle id="context" title="Context" />
            <div className="max-w-3xl space-y-4">
              {study.problem.map((paragraph) => (
                <p key={paragraph} className="text-[17px] leading-[27px] text-pretty text-sub">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          <section aria-labelledby="architecture">
            <SectionTitle id="architecture" title="Architecture" />
            <Reveal>
              <ArchitectureDiagram
                diagram={study.diagram}
                alt={study.diagramAlt}
                caption={study.diagramCaption}
              />
            </Reveal>
            <h3 className="mt-10 mb-4 text-lg">{study.flowTitle}</h3>
            <Flow steps={study.flow} />
          </section>

          <section aria-labelledby="decisions">
            <SectionTitle id="decisions" title="Key decisions" />
            <Decisions decisions={study.decisions} />
          </section>

          <section aria-labelledby="results">
            <SectionTitle id="results" title="Results" />
            <Results results={study.results} />
          </section>

          <section aria-labelledby="resilience">
            <SectionTitle id="resilience" title="Failure testing" />
            <Resilience resilience={study.resilience} />
          </section>

          {study.contest && (
            <section aria-labelledby="contest">
              <SectionTitle id="contest" title="Running a contest" />
              <Contest contest={study.contest} />
            </section>
          )}

          <section aria-labelledby="incidents">
            <SectionTitle id="incidents" title="What broke" />
            <Incidents incidents={study.incidents} />
          </section>

          <section aria-labelledby="next">
            <SectionTitle id="next" title="What’s next" />
            <NextSteps steps={study.next} />
          </section>

          <nav
            aria-label="More case studies"
            className="flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-[17px]"
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sub transition-colors hover:text-fg"
            >
              <VscArrowLeft aria-hidden /> All projects
            </Link>
            {sibling && (
              <Link
                href={`/projects/${sibling.slug}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                {sibling.name} case study <VscArrowRight aria-hidden />
              </Link>
            )}
          </nav>
        </div>
      </div>

      <Lightbox items={items} index={open} onIndexChange={setOpen} />
    </Page>
  );
}
