'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import type { IconType } from 'react-icons';
import { VscChecklist, VscCircleSlash, VscDebugDisconnect } from 'react-icons/vsc';

import { useShell } from '@/components/shell/ShellProvider';
import { CountUp } from '@/components/ui/CountUp';
import { Reveal } from '@/components/ui/Reveal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import type { CaseStudy, Decision, Incident, Metric, Result } from '@/content/caseStudies';

export function SectionTitle({ id, index, title }: { id: string; index: number; title: string }) {
  return (
    <Reveal>
      <h2
        id={id}
        className="mb-6 flex scroll-mt-8 items-baseline gap-3 text-2xl font-semibold tracking-tight text-fg-strong md:text-3xl"
      >
        <span
          aria-hidden
          data-text={`## ${String(index).padStart(2, '0')}`}
          className="font-mono text-sm font-normal text-syn-keyword before:content-[attr(data-text)]"
        />
        {title}
      </h2>
    </Reveal>
  );
}

export function Metrics({ metrics }: { metrics: readonly Metric[] }) {
  return (
    <ul className="grid gap-3 @xl:grid-cols-2 @4xl:grid-cols-4">
      {metrics.map((metric, i) => (
        <li key={metric.label}>
          <Reveal delay={i * 0.06} className="h-full">
            <SpotlightCard className="h-full p-5">
              <p className="text-3xl font-semibold tracking-tight text-fg-strong md:text-4xl">
                <CountUp {...metric} />
              </p>
              <p className="mt-1 text-sm font-medium text-accent">{metric.label}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">{metric.detail}</p>
            </SpotlightCard>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function Flow({ steps }: { steps: CaseStudy['flow'] }) {
  return (
    <ol className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-line">
      {steps.map((step, i) => (
        <li key={step.title}>
          <Reveal delay={i * 0.08} className="relative flex gap-4">
            <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-editor font-mono text-xs text-accent">
              {i + 1}
            </span>
            <div className="min-w-0 pt-1">
              <h3 className="font-semibold text-fg-strong">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{step.body}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

function Labelled({ label, tone, children }: { label: string; tone: string; children: ReactNode }) {
  return (
    <div>
      <p className={`font-mono text-[11px] tracking-wide uppercase ${tone}`}>{label}</p>
      <p className="mt-1 text-sm leading-relaxed text-fg/90">{children}</p>
    </div>
  );
}

function DecisionCard({ decision }: { decision: Decision }) {
  return (
    <SpotlightCard className="flex h-full flex-col p-5 md:p-6">
      <p className="font-mono text-[11px] text-syn-var">{decision.ref}</p>
      <h3 className="mt-1.5 text-lg leading-snug font-semibold text-fg-strong">{decision.title}</h3>
      <div className="mt-4 space-y-3">
        <Labelled label="Context" tone="text-muted">
          {decision.context}
        </Labelled>
        <Labelled label="Decision" tone="text-accent">
          {decision.choice}
        </Labelled>
        <Labelled label="Trade-off" tone="text-syn-type">
          {decision.tradeoff}
        </Labelled>
      </div>
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label="Alternatives considered">
        {decision.rejected.map((option) => (
          <li
            key={option}
            className="flex items-center gap-1.5 rounded-md border border-line px-2 py-0.5 text-[11px] text-muted"
          >
            <VscCircleSlash aria-hidden className="shrink-0" />
            {option}
          </li>
        ))}
      </ul>
    </SpotlightCard>
  );
}

export function Decisions({ decisions }: { decisions: readonly Decision[] }) {
  return (
    <ul className="grid gap-4 @3xl:grid-cols-2">
      {decisions.map((decision, i) => (
        <li key={decision.title}>
          <Reveal delay={(i % 2) * 0.08} className="h-full">
            <DecisionCard decision={decision} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

function delta({ before, after, higherIsBetter }: Result): string {
  if (!higherIsBetter) {
    if (after === 0) return 'eliminated';
    const ratio = before / after;
    return ratio >= 2
      ? `${ratio.toFixed(ratio >= 10 ? 0 : 1)}× lower`
      : `−${Math.round((1 - after / before) * 100)}%`;
  }
  if (before === 0) return 'from zero';
  const ratio = after / before;
  return ratio >= 2 ? `${ratio.toFixed(1)}× higher` : `+${Math.round((ratio - 1) * 100)}%`;
}

const show = (n: number, unit: string) =>
  `${n.toLocaleString('en-US')}${unit === '%' || unit.startsWith('/') ? '' : ' '}${unit}`.trim();

function Bar({
  value,
  max,
  className,
  delay,
}: {
  value: number;
  max: number;
  className: string;
  delay: number;
}) {
  const { editorRef } = useShell();
  const reduce = useReducedMotion();
  const pct = Math.max((value / max) * 100, 0.8);
  return (
    <div className="h-2 flex-1 overflow-hidden rounded-full bg-hover">
      <motion.div
        className={`h-full origin-left rounded-full ${className}`}
        style={{ width: `${pct}%` }}
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ root: editorRef, once: true }}
        transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

export function Results({ results }: { results: CaseStudy['results'] }) {
  return (
    <div>
      <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted md:text-base">
        {results.intro}
      </p>
      <SpotlightCard className="p-5 md:p-6">
        <div className="mb-5 flex gap-4 font-mono text-[11px] text-muted" aria-hidden>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-muted/50" /> before / baseline
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-accent" /> after
          </span>
        </div>
        <ul className="space-y-5">
          {results.items.map((item, i) => {
            const max = Math.max(item.before, item.after);
            return (
              <li
                key={item.label}
                className="grid gap-2 @2xl:grid-cols-[13rem_minmax(0,1fr)_6.5rem] @2xl:items-center @2xl:gap-4"
              >
                <p className="text-sm font-medium text-fg-strong">{item.label}</p>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <Bar value={item.before} max={max} className="bg-muted/50" delay={i * 0.06} />
                    <span className="w-28 shrink-0 font-mono text-[11px] text-muted">
                      {item.beforeLabel ?? show(item.before, item.unit)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Bar
                      value={item.after}
                      max={max}
                      className="bg-accent"
                      delay={0.2 + i * 0.06}
                    />
                    <span className="w-28 shrink-0 font-mono text-[11px] text-fg-strong">
                      {item.afterLabel ?? show(item.after, item.unit)}
                    </span>
                  </div>
                </div>
                <p className="w-fit rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent @2xl:justify-self-end">
                  {delta(item)}
                </p>
              </li>
            );
          })}
        </ul>
      </SpotlightCard>
      <p className="mt-3 text-xs text-muted">
        {results.note}{' '}
        <a
          href={results.source.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline underline-offset-2"
        >
          {results.source.label}
        </a>
      </p>
    </div>
  );
}

interface RowListProps {
  intro: string;
  rows: readonly { label: string; text: string }[];
  icon: IconType;
}

function RowList({ intro, rows, icon: Icon }: RowListProps) {
  return (
    <div>
      <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted md:text-base">{intro}</p>
      <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line">
        {rows.map((row, i) => (
          <li key={row.label}>
            <Reveal
              delay={i * 0.06}
              y={8}
              className="grid gap-1 bg-editor px-5 py-4 @2xl:grid-cols-[12rem_minmax(0,1fr)] @2xl:gap-6"
            >
              <p className="flex items-center gap-2 font-mono text-sm text-syn-keyword">
                <Icon aria-hidden className="shrink-0" />
                {row.label}
              </p>
              <p className="text-sm leading-relaxed text-fg/90">{row.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Resilience({ resilience }: { resilience: CaseStudy['resilience'] }) {
  return (
    <RowList
      intro={resilience.intro}
      rows={resilience.rows.map((row) => ({ label: row.failure, text: row.effect }))}
      icon={VscDebugDisconnect}
    />
  );
}

export function Contest({ contest }: { contest: NonNullable<CaseStudy['contest']> }) {
  return (
    <RowList
      intro={contest.intro}
      rows={contest.rows.map((row) => ({ label: row.title, text: row.body }))}
      icon={VscChecklist}
    />
  );
}

function IncidentCard({ incident }: { incident: Incident }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-editor">
      <p className="border-b border-line bg-sidebar px-4 py-2 font-mono text-xs text-fg-strong">
        {incident.title}
      </p>
      <div className="flex flex-1 flex-col font-mono text-[12.5px] leading-relaxed">
        <p className="flex gap-3 bg-red-500/8 px-4 py-3 text-fg/90">
          <span className="text-red-500 select-none" aria-hidden>
            −
          </span>
          <span>
            <span className="sr-only">Problem: </span>
            {incident.found}
          </span>
        </p>
        <p className="flex flex-1 gap-3 bg-emerald-500/8 px-4 py-3 text-fg/90">
          <span className="text-emerald-500 select-none" aria-hidden>
            +
          </span>
          <span>
            <span className="sr-only">Fix: </span>
            {incident.fix}
          </span>
        </p>
      </div>
    </div>
  );
}

export function Incidents({ incidents }: { incidents: readonly Incident[] }) {
  return (
    <ul className="grid gap-4 @3xl:grid-cols-2">
      {incidents.map((incident, i) => (
        <li key={incident.title}>
          <Reveal delay={(i % 2) * 0.08} className="h-full">
            <IncidentCard incident={incident} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function NextSteps({ steps }: { steps: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {steps.map((step, i) => (
        <li key={step}>
          <Reveal delay={i * 0.05} y={8} className="flex gap-3 text-sm leading-relaxed text-fg/90">
            <span className="mt-0.5 font-mono text-xs text-muted select-none" aria-hidden>
              - [ ]
            </span>
            {step}
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
