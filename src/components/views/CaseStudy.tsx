'use client';

import { motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useState, type MouseEvent } from 'react';
import {
  VscArrowLeft,
  VscArrowRight,
  VscGithubAlt,
  VscLinkExternal,
  VscListTree,
  VscLock,
} from 'react-icons/vsc';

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
import { BrowserFrame } from '@/components/ui/BrowserFrame';
import { Lightbox, type LightboxItem } from '@/components/ui/Lightbox';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { CaseStudy as Study } from '@/content/caseStudies';
import type { Project } from '@/content/projects';
import { cn } from '@/lib/cn';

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
      <p className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-wider text-muted uppercase">
        <VscListTree aria-hidden /> Outline
      </p>
      <ul className="border-l border-line">
        {sections.map((section, i) => {
          const current = active === section.id;
          return (
            <li key={section.id} className="relative">
              {current && (
                <motion.span
                  layoutId="outline-indicator"
                  className="absolute top-0 bottom-0 -left-px w-px bg-accent"
                  transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                />
              )}
              <a
                href={`#${section.id}`}
                onClick={(event) => jump(event, section.id)}
                aria-current={current ? 'location' : undefined}
                className={cn(
                  'flex gap-2 py-1.5 pl-4 text-[13px] transition-colors',
                  current ? 'text-fg-strong' : 'text-muted hover:text-fg',
                )}
              >
                <span className="font-mono text-[11px] text-syn-keyword">
                  {String(i + 1).padStart(2, '0')}
                </span>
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
      <dt className="font-mono text-[11px] tracking-wide text-muted uppercase">{label}</dt>
      <dd className="mt-1 text-sm text-fg-strong">{value}</dd>
    </div>
  );
}

function mediaItems(project: Project): LightboxItem[] {
  const items: LightboxItem[] = [];
  const { video, gallery = [] } = project.media;
  if (video) items.push({ kind: 'video', ...video, title: `${project.name} demo` });
  for (const image of gallery) items.push({ kind: 'image', ...image });
  return items;
}

interface CaseStudyProps {
  study: Study;
  project: Project;
  sibling?: { slug: string; name: string; file: string };
}

export function CaseStudy({ study, project, sibling }: CaseStudyProps) {
  const [open, setOpen] = useState<number | null>(null);
  const items = mediaItems(project);
  const sections: readonly Section[] = study.contest ? allSections : contestless;
  const n = (id: SectionId) => sections.findIndex((s) => s.id === id) + 1;

  return (
    <article className="@container mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
      <Reveal y={6}>
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
        >
          <VscArrowLeft aria-hidden /> projects.js
        </Link>
      </Reveal>

      <SectionHeading
        eyebrow={`docs/case-studies/${study.file}`}
        title={project.name}
        description={study.summary}
      />

      <div className="grid grid-cols-1 gap-10 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] @4xl:items-center">
        <Reveal className="space-y-6">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
            <Meta label="Role" value={study.role} />
            <Meta label="Timeline" value={study.timeline} />
            <Meta label="Status" value={project.status ?? 'Live'} />
            <Meta label="Scope" value={study.scope} />
          </dl>
          <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent"
              >
                {tech}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-2">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-fg transition-transform hover:-translate-y-0.5"
              >
                Live site <VscLinkExternal aria-hidden />
              </a>
            )}
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:bg-hover"
              >
                <VscGithubAlt aria-hidden /> Source
              </a>
            ) : (
              project.private && (
                <span className="inline-flex items-center gap-2 px-2 py-2 text-sm text-muted">
                  <VscLock aria-hidden /> Private repo
                </span>
              )
            )}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <BrowserFrame project={project} onOpen={() => setOpen(0)} />
        </Reveal>
      </div>

      <div className="mt-14">
        <Metrics metrics={study.metrics} />
      </div>

      <div className="mt-20 grid grid-cols-1 gap-12 @6xl:grid-cols-[11rem_minmax(0,1fr)]">
        <aside className="hidden @6xl:block">
          <Outline sections={sections} />
        </aside>

        <div className="min-w-0 space-y-20">
          <section aria-labelledby="context">
            <SectionTitle id="context" index={n('context')} title="Context" />
            <div className="max-w-3xl space-y-4">
              {study.problem.map((paragraph, i) => (
                <Reveal key={paragraph} delay={i * 0.05}>
                  <p className="leading-relaxed text-fg/90 md:text-[17px]">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </section>

          <section aria-labelledby="architecture">
            <SectionTitle id="architecture" index={n('architecture')} title="Architecture" />
            <Reveal>
              <ArchitectureDiagram
                diagram={study.diagram}
                alt={study.diagramAlt}
                caption={study.diagramCaption}
              />
            </Reveal>
            <h3 className="mt-12 mb-6 font-mono text-sm text-syn-var">
              <span aria-hidden className="before:content-['###_']" />
              {study.flowTitle}
            </h3>
            <Flow steps={study.flow} />
          </section>

          <section aria-labelledby="decisions">
            <SectionTitle id="decisions" index={n('decisions')} title="Key decisions" />
            <Decisions decisions={study.decisions} />
          </section>

          <section aria-labelledby="results">
            <SectionTitle id="results" index={n('results')} title="Results" />
            <Results results={study.results} />
          </section>

          <section aria-labelledby="resilience">
            <SectionTitle id="resilience" index={n('resilience')} title="Failure testing" />
            <Resilience resilience={study.resilience} />
          </section>

          {study.contest && (
            <section aria-labelledby="contest">
              <SectionTitle id="contest" index={n('contest')} title="Running a contest" />
              <Contest contest={study.contest} />
            </section>
          )}

          <section aria-labelledby="incidents">
            <SectionTitle id="incidents" index={n('incidents')} title="What broke" />
            <Incidents incidents={study.incidents} />
          </section>

          <section aria-labelledby="next">
            <SectionTitle id="next" index={n('next')} title="What’s next" />
            <NextSteps steps={study.next} />
          </section>

          <nav
            aria-label="More case studies"
            className="grid gap-3 border-t border-line pt-10 @2xl:grid-cols-2"
          >
            <Link
              href="/projects"
              className="group rounded-xl border border-line p-5 transition-colors hover:border-accent/60 hover:bg-hover"
            >
              <p className="flex items-center gap-2 font-mono text-[11px] text-muted">
                <VscArrowLeft
                  aria-hidden
                  className="transition-transform group-hover:-translate-x-0.5"
                />
                Back
              </p>
              <p className="mt-1 font-semibold text-fg-strong">All projects</p>
            </Link>
            {sibling && (
              <Link
                href={`/projects/${sibling.slug}`}
                className="group rounded-xl border border-line p-5 text-right transition-colors hover:border-accent/60 hover:bg-hover"
              >
                <p className="flex items-center justify-end gap-2 font-mono text-[11px] text-muted">
                  {sibling.file}
                  <VscArrowRight
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </p>
                <p className="mt-1 font-semibold text-fg-strong">{sibling.name} case study</p>
              </Link>
            )}
          </nav>
        </div>
      </div>

      <Lightbox items={items} index={open} onIndexChange={setOpen} />
    </article>
  );
}
