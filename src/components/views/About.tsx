'use client';

import Link from 'next/link';
import type { IconType } from 'react-icons';
import { TbTopologyStar3 } from 'react-icons/tb';
import {
  VscArrowRight,
  VscCloud,
  VscGlobe,
  VscMortarBoard,
  VscSparkle,
  VscTerminal,
  VscWorkspaceTrusted,
} from 'react-icons/vsc';

import { Reveal } from '@/components/ui/Reveal';
import { ScrollHighlight } from '@/components/ui/ScrollHighlight';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { achievements, education, experience, focusAreas, profile } from '@/content/profile';

const focusIcons: IconType[] = [VscGlobe, TbTopologyStar3, VscCloud, VscSparkle, VscTerminal];

const bio =
  'Hey! I’m a computer science undergrad from Kolkata who loves building systems end to end: event-driven microservices, caching layers that make things fast, data pipelines and, lately, AI-powered products. I care about measuring what I ship, from p95 latency to model accuracy.';

const Tag = ({ children }: { children: string }) => (
  <p className="font-mono text-xs text-syn-var/70">{children}</p>
);

const SectionTitle = ({ id, children }: { id: string; children: string }) => (
  <h2 id={id} className="mt-3 mb-8 text-2xl font-semibold tracking-tight text-fg-strong">
    {children}
  </h2>
);

export function About() {
  return (
    <article className="mx-auto max-w-5xl px-6 py-14 md:px-12 md:py-20">
      <SectionHeading
        eyebrow="<h1>"
        title="About me"
        description={
          <>
            {profile.role} · {profile.location} ·{' '}
            <span className="font-mono text-sm text-fg">@{profile.handle}</span>
          </>
        }
      />

      <Tag>{'<p>'}</Tag>
      <ScrollHighlight
        text={bio}
        className="my-4 max-w-4xl text-2xl leading-snug font-medium tracking-tight text-fg-strong md:text-[2.1rem]"
      />
      <Tag>{'</p>'}</Tag>

      <section className="mt-24" aria-labelledby="experience">
        <Reveal>
          <Tag>{'<section id="experience">'}</Tag>
          <SectionTitle id="experience">Experience</SectionTitle>
        </Reveal>

        <ol className="relative ml-2 space-y-10 border-l border-line pl-8">
          {experience.map((item, i) => (
            <li key={item.role} className="relative">
              <Reveal delay={i * 0.08}>
                <span
                  aria-hidden
                  className="absolute top-1.5 -left-[39px] size-3.5 rounded-full border-2 border-accent bg-editor"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-medium text-fg-strong">
                    {item.role} <span className="text-accent">· {item.organization}</span>
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {item.period}
                    {item.location && ` · ${item.location}`}
                  </span>
                </div>
                {item.context && <p className="mt-0.5 text-sm text-muted italic">{item.context}</p>}
                <ul className="mt-3 space-y-1.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-fg/90">
                      <VscArrowRight className="mt-1 shrink-0 text-accent" size={12} aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
          <li className="relative">
            <Reveal delay={0.16}>
              <span
                aria-hidden
                className="absolute top-1.5 -left-[39px] size-3.5 rounded-full border-2 border-muted bg-editor"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="flex items-center gap-2 text-lg font-medium text-fg-strong">
                  <VscMortarBoard className="text-accent" aria-hidden />
                  {education.school}
                </h3>
                <span className="font-mono text-xs text-muted">{education.period}</span>
              </div>
              <p className="mt-1 text-sm text-muted">
                {education.degree} · {education.grade}
              </p>
            </Reveal>
          </li>
        </ol>
        <Tag>{'</section>'}</Tag>
      </section>

      <section className="mt-24" aria-labelledby="landscape">
        <Reveal>
          <Tag>{'<section id="landscape">'}</Tag>
          <SectionTitle id="landscape">What I work on</SectionTitle>
        </Reveal>

        <ol className="grid gap-4 md:grid-cols-2">
          {focusAreas.map((area, i) => {
            const Icon = focusIcons[i] ?? VscGlobe;
            return (
              <li
                key={area.title}
                className={i === focusAreas.length - 1 ? 'md:col-span-2' : undefined}
              >
                <Reveal delay={i * 0.06} className="h-full">
                  <SpotlightCard className="group h-full p-6 transition-transform duration-300 hover:-translate-y-1">
                    <div className="mb-8 flex items-center justify-between">
                      <span className="flex size-10 items-center justify-center rounded-lg border border-line bg-editor text-accent transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                        <Icon size={20} aria-hidden />
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="text-lg font-medium text-fg-strong">{area.title}</h3>
                    <p className="mt-1.5 text-sm text-muted">{area.body}</p>
                  </SpotlightCard>
                </Reveal>
              </li>
            );
          })}
        </ol>
        <Tag>{'</section>'}</Tag>
      </section>

      <section className="mt-24" aria-labelledby="achievements">
        <Reveal>
          <Tag>{'<section id="achievements">'}</Tag>
          <SectionTitle id="achievements">Achievements</SectionTitle>
        </Reveal>
        <ul className="grid gap-3 md:grid-cols-2">
          {achievements.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={(i % 2) * 0.06} className="h-full">
                <div className="flex h-full gap-3 rounded-xl border border-line p-4 transition-colors hover:border-accent/50">
                  <VscWorkspaceTrusted
                    className="mt-0.5 shrink-0 text-accent-2"
                    size={18}
                    aria-hidden
                  />
                  <div>
                    <p className="text-sm font-medium text-fg-strong">{item.title}</p>
                    <p className="mt-0.5 text-sm text-muted">{item.detail}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <Reveal className="mt-20 flex flex-wrap gap-6 text-sm">
        <Link
          href="/resume"
          className="group inline-flex items-center gap-2 font-medium text-accent"
        >
          Open resume.pdf
          <VscArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 font-medium text-accent"
        >
          Open projects.js
          <VscArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </Reveal>
    </article>
  );
}
