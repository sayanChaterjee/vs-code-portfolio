import { MeasuredDiff } from '@/components/ui/MeasuredDiff';
import { Row } from '@/components/ui/Page';
import { Reveal } from '@/components/ui/Reveal';
import type { CaseStudy, Decision, Incident, Metric, Result } from '@/content/caseStudies';

export function SectionTitle({ id, title }: { id: string; title: string }) {
  return (
    <h2
      id={id}
      className="mb-6 scroll-mt-8 text-[28px] leading-9 tracking-[-0.01em] before:font-mono before:text-xl before:tracking-normal before:text-muted before:content-['##_']"
    >
      {title}
    </h2>
  );
}

const Intro = ({ children }: { children: string }) => (
  <p className="mb-6 max-w-3xl text-[17px] leading-[27px] text-pretty text-sub">{children}</p>
);

function formatMetric({ value, decimals = 0, prefix = '', suffix = '' }: Metric) {
  const number = value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${prefix}${number}${suffix}`;
}

export function Metrics({ metrics }: { metrics: readonly Metric[] }) {
  return (
    <ul className="grid gap-x-6 @md:grid-cols-2 @3xl:grid-cols-4">
      {metrics.map((metric) => (
        <li key={metric.label} className="border-t border-line py-5">
          <p className="text-[34px] leading-10 tracking-[-0.01em] tabular-nums">
            {formatMetric(metric)}
          </p>
          <p className="mt-1 text-[15px] leading-6">{metric.label}</p>
          <p className="mt-1 text-sm leading-5 text-muted">{metric.detail}</p>
        </li>
      ))}
    </ul>
  );
}

export function Flow({ steps }: { steps: CaseStudy['flow'] }) {
  return (
    <ol>
      {steps.map((step, i) => (
        <li key={step.title} className="flex gap-4 border-t border-line py-4">
          <span aria-hidden className="w-6 shrink-0 font-mono text-sm leading-6 text-muted">
            {i + 1}
          </span>
          <div className="min-w-0">
            <h4 className="text-base leading-6">{step.title}</h4>
            <p className="mt-1 text-[15px] leading-[23px] text-sub">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function DecisionEntry({ decision }: { decision: Decision }) {
  const parts = [
    { label: 'Context', text: decision.context },
    { label: 'Decision', text: decision.choice },
    { label: 'Trade-off', text: decision.tradeoff },
    { label: 'Considered', text: decision.rejected.join(' · ') },
  ];
  return (
    <div className="border-t border-line py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-xl leading-7">{decision.title}</h3>
        <p className="font-mono text-[13px] text-muted">{decision.ref}</p>
      </div>
      <dl className="mt-4 space-y-3 text-[15px] leading-[23px]">
        {parts.map(({ label, text }) => (
          <div key={label} className="grid gap-x-6 @xl:grid-cols-[96px_minmax(0,1fr)]">
            <dt className="text-muted">{label}</dt>
            <dd className={label === 'Decision' ? 'text-fg' : 'text-sub'}>{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Decisions({ decisions }: { decisions: readonly Decision[] }) {
  return (
    <ul>
      {decisions.map((decision) => (
        <li key={decision.title}>
          <Reveal>
            <DecisionEntry decision={decision} />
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

export function Results({ results }: { results: CaseStudy['results'] }) {
  return (
    <div>
      <Intro>{results.intro}</Intro>
      <MeasuredDiff
        title="results.diff"
        items={results.items.map((item) => ({
          label: item.label,
          note: delta(item),
          before: item.before,
          after: item.after,
          beforeText: item.beforeLabel ?? show(item.before, item.unit),
          afterText: item.afterLabel ?? show(item.after, item.unit),
        }))}
      />
      <p className="mt-4 text-sm leading-6 text-muted">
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

function RowList({
  intro,
  rows,
}: {
  intro: string;
  rows: readonly { label: string; text: string }[];
}) {
  return (
    <div>
      <Intro>{intro}</Intro>
      <Reveal>
        {rows.map((row) => (
          <Row key={row.label} as="h3" label={<span className="text-fg">{row.label}</span>}>
            <p className="text-[15px] leading-6 text-sub">{row.text}</p>
          </Row>
        ))}
      </Reveal>
    </div>
  );
}

export function Resilience({ resilience }: { resilience: CaseStudy['resilience'] }) {
  return (
    <RowList
      intro={resilience.intro}
      rows={resilience.rows.map((row) => ({ label: row.failure, text: row.effect }))}
    />
  );
}

export function Contest({ contest }: { contest: NonNullable<CaseStudy['contest']> }) {
  return (
    <RowList
      intro={contest.intro}
      rows={contest.rows.map((row) => ({ label: row.title, text: row.body }))}
    />
  );
}

function IncidentEntry({ incident }: { incident: Incident }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-card">
      <h3 className="border-b border-line px-4 py-3 text-base leading-6 @xl:px-5">
        {incident.title}
      </h3>
      <div className="text-[15px] leading-[23px]">
        <p className="flex gap-3 bg-removed-bg px-4 py-3 @xl:px-5">
          <span className="font-mono text-removed select-none" aria-hidden>
            -
          </span>
          <span>
            <span className="sr-only">Problem: </span>
            {incident.found}
          </span>
        </p>
        <p className="flex gap-3 bg-added-bg px-4 py-3 @xl:px-5">
          <span className="font-mono text-added select-none" aria-hidden>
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
    <ul className="space-y-4">
      {incidents.map((incident) => (
        <li key={incident.title}>
          <Reveal>
            <IncidentEntry incident={incident} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function NextSteps({ steps }: { steps: readonly string[] }) {
  return (
    <ul>
      {steps.map((step) => (
        <li
          key={step}
          className="flex gap-3 border-t border-line py-3 text-[15px] leading-[23px] text-sub"
        >
          <span className="shrink-0 font-mono text-sm text-muted select-none" aria-hidden>
            - [ ]
          </span>
          {step}
        </li>
      ))}
    </ul>
  );
}
