'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  VscArrowRight,
  VscBook,
  VscGithubAlt,
  VscLinkExternal,
  VscLock,
  VscPlay,
} from 'react-icons/vsc';

import { BrowserFrame } from '@/components/ui/BrowserFrame';
import { Lightbox, type LightboxItem } from '@/components/ui/Lightbox';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { findCaseStudy } from '@/content/caseStudies';
import { profile } from '@/content/profile';
import type { Project } from '@/content/projects';
import { cn } from '@/lib/cn';

function lightboxItems(project: Project): LightboxItem[] {
  const items: LightboxItem[] = [];
  const { video, gallery = [] } = project.media;
  if (video) items.push({ kind: 'video', ...video, title: `${project.name} demo` });
  for (const image of gallery) items.push({ kind: 'image', ...image });
  return items;
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const hasCaseStudy = findCaseStudy(project.slug) !== undefined;
  const items = lightboxItems(project);
  const [open, setOpen] = useState<number | null>(null);
  const gallery = project.media.gallery ?? [];
  const galleryOffset = project.media.video ? 1 : 0;

  return (
    <Reveal>
      <SpotlightCard className="@container relative p-5 md:p-7">
        <div className="grid grid-cols-1 items-start gap-8 @3xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className={cn('space-y-3', index % 2 === 1 && '@3xl:order-last')}>
            <BrowserFrame project={project} onOpen={() => setOpen(0)} />
            {gallery.length > 0 && (
              <ul className="grid grid-cols-3 gap-2">
                {gallery.map((image, i) => (
                  <li key={image.src}>
                    <button
                      type="button"
                      onClick={() => setOpen(i + galleryOffset)}
                      aria-label={`View screenshot: ${image.alt}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden rounded-lg border border-line transition-colors hover:border-accent/60"
                    >
                      <Image
                        src={image.src}
                        alt=""
                        fill
                        sizes="12rem"
                        className="object-cover object-top transition-transform duration-500 hover:scale-105"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted">
              <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
              <span>{project.period}</span>
              {project.status && (
                <span className="flex items-center gap-1.5 rounded-full border border-syn-type/30 px-2 py-0.5 text-syn-type">
                  <span className="size-1.5 animate-pulse-soft rounded-full bg-syn-type" />
                  {project.status}
                </span>
              )}
              {project.private && (
                <span className="flex items-center gap-1 rounded-full border border-line px-2 py-0.5">
                  <VscLock aria-hidden /> Private repo
                </span>
              )}
            </div>

            <h2 className="text-2xl font-semibold tracking-tight text-fg-strong md:text-3xl">
              {project.name}
            </h2>
            <p className="mt-2 text-sm text-muted md:text-base">{project.tagline}</p>

            <ul className="mt-5 space-y-2.5">
              {project.points.map((point) => (
                <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-fg/90">
                  <VscArrowRight className="mt-1 shrink-0 text-accent" size={12} aria-hidden />
                  {point}
                </li>
              ))}
            </ul>

            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {hasCaseStudy && (
                <Link
                  href={`/projects/${project.slug}`}
                  className="group/cs inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-fg transition-transform hover:-translate-y-0.5"
                >
                  <VscBook aria-hidden /> Case study
                  <VscArrowRight
                    aria-hidden
                    className="transition-transform group-hover/cs:translate-x-0.5"
                  />
                </Link>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:bg-hover"
                >
                  Live site <VscLinkExternal aria-hidden />
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:bg-hover"
                >
                  <VscGithubAlt aria-hidden /> Source
                </a>
              )}
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={() => setOpen(0)}
                  className="inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-muted transition-colors hover:text-fg"
                >
                  <VscPlay aria-hidden /> Demo
                </button>
              )}
            </div>
          </div>
        </div>
      </SpotlightCard>
      <Lightbox items={items} index={open} onIndexChange={setOpen} />
    </Reveal>
  );
}

export function Projects({ projects }: { projects: readonly Project[] }) {
  return (
    <article className="mx-auto max-w-6xl px-6 py-14 md:px-12 md:py-20">
      <SectionHeading
        eyebrow="export const projects = ["
        title="Projects"
        description="Systems I've designed end to end: measured, load-tested and live."
      />

      <ul className="space-y-8">
        {projects.map((project, i) => (
          <li key={project.slug}>
            <ProjectCard project={project} index={i} />
          </li>
        ))}
      </ul>

      <Reveal className="mt-12 flex items-center justify-between gap-4">
        <p className="font-mono text-xs text-syn-var">];</p>
        <a
          href={`${profile.github.url}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
        >
          More on GitHub <VscLinkExternal aria-hidden />
        </a>
      </Reveal>
    </article>
  );
}
