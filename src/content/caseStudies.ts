import { BROWSER_EDITOR_REPO_URL, CAREERPATH_REPO_URL } from './projects';

export type NodeKind = 'client' | 'edge' | 'service' | 'store' | 'stream' | 'external';

export interface DiagramNode {
  id: string;
  label: string;
  detail: string;
  kind: NodeKind;
  col: number;
  row: number;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  async?: boolean;
}

export interface Diagram {
  nodes: readonly DiagramNode[];
  edges: readonly DiagramEdge[];
}

export interface Metric {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
}

export interface Decision {
  ref: string;
  title: string;
  context: string;
  choice: string;
  tradeoff: string;
  rejected: readonly string[];
}

export interface Result {
  label: string;
  before: number;
  after: number;
  unit: string;
  higherIsBetter?: boolean;
  beforeLabel?: string;
  afterLabel?: string;
}

export interface Incident {
  title: string;
  found: string;
  fix: string;
}

export interface CaseStudy {
  slug: string;
  file: string;
  summary: string;
  role: string;
  timeline: string;
  scope: string;
  metrics: readonly Metric[];
  problem: readonly string[];
  diagram: Diagram;
  diagramAlt: string;
  diagramCaption: string;
  flowTitle: string;
  flow: readonly { title: string; body: string }[];
  decisions: readonly Decision[];
  results: {
    intro: string;
    items: readonly Result[];
    note: string;
    source: { label: string; href: string };
  };
  resilience: {
    intro: string;
    rows: readonly { failure: string; effect: string }[];
  };
  contest?: {
    intro: string;
    rows: readonly { title: string; body: string }[];
  };
  incidents: readonly Incident[];
  next: readonly string[];
}

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: 'browser-editor',
    file: 'browser-editor.md',
    summary:
      'A browser-based HTML/CSS/JS editor with live preview and timed coding contests. I rebuilt its backend as four event-driven services, then load-tested and broke it on purpose until the numbers held.',
    role: 'Solo: design, backend, frontend, infra',
    timeline: 'Jan – Mar 2026',
    scope: '4 services · 16 ADRs · 227 automated tests · 65-check smoke test',
    metrics: [
      {
        value: 85,
        suffix: '%',
        label: 'lower gateway p95',
        detail: '224 ms → 34 ms with a Redis session cache',
      },
      {
        value: 9.7,
        decimals: 1,
        suffix: '×',
        label: 'fewer MongoDB queries',
        detail: '2,916 → 302 during a 5-minute contest',
      },
      {
        value: 0,
        suffix: '%',
        label: 'failed requests',
        detail: 'down from 4.13% in the editor load test',
      },
      {
        value: 44.4,
        decimals: 1,
        suffix: ' req/s',
        label: 'editor throughput',
        detail: 'up from 24, every container capped at 0.5 CPU',
      },
    ],
    problem: [
      'The editor autosaves every few seconds, and in a contest every participant saves at the same moment. Saves were already buffered in Redis, but each one still read MongoDB first, and the gateway was leaking memory. Autosave p95 reached 1.78 s. In a separate editor-opening test, 4.13% of requests failed.',
      'The gateway checked every request against identity-service: 152 ms of its 224 ms p95. Bans had to take effect immediately, so a long-lived token cache was not an option. And on a free tier where every service has a public URL, one shared secret was all that stood between the internet and acting as any user.',
      'Goal: keep the editor fast under contest load, stay correct when any dependency dies, and record every trade-off as it was made.',
    ],
    diagram: {
      nodes: [
        {
          id: 'browser',
          label: 'Browser',
          detail: 'editor · IndexedDB',
          kind: 'client',
          col: 0,
          row: 1,
        },
        {
          id: 'bff',
          label: 'Next.js /api',
          detail: 'proxy on Vercel',
          kind: 'edge',
          col: 1,
          row: 1,
        },
        {
          id: 'gateway',
          label: 'API gateway',
          detail: 'sessions · signing',
          kind: 'edge',
          col: 2,
          row: 1,
        },
        { id: 'kafka', label: 'Kafka', detail: 'outbox · DLQ', kind: 'stream', col: 2, row: 0 },
        { id: 'redis', label: 'Redis', detail: 'sessions · buffer', kind: 'store', col: 2, row: 2 },
        {
          id: 'identity',
          label: 'identity',
          detail: 'Better Auth',
          kind: 'service',
          col: 3,
          row: 0,
        },
        { id: 'code', label: 'code', detail: 'write-behind', kind: 'service', col: 3, row: 1 },
        {
          id: 'contest',
          label: 'contest',
          detail: 'rooms · strikes',
          kind: 'service',
          col: 3,
          row: 2,
        },
        { id: 'db-auth', label: 'ceditor_auth', detail: 'MongoDB', kind: 'store', col: 4, row: 0 },
        { id: 'db-code', label: 'ceditor_code', detail: 'MongoDB', kind: 'store', col: 4, row: 1 },
        {
          id: 'db-contest',
          label: 'ceditor_contest',
          detail: 'MongoDB',
          kind: 'store',
          col: 4,
          row: 2,
        },
      ],
      edges: [
        { from: 'browser', to: 'bff', label: 'same origin' },
        { from: 'bff', to: 'gateway', label: 'client IP' },
        { from: 'gateway', to: 'redis', label: 'session cache' },
        { from: 'gateway', to: 'identity' },
        { from: 'gateway', to: 'code' },
        { from: 'gateway', to: 'contest' },
        { from: 'identity', to: 'db-auth' },
        { from: 'code', to: 'db-code', label: 'flush 60s' },
        { from: 'contest', to: 'db-contest' },
        { from: 'identity', to: 'kafka', async: true },
        { from: 'contest', to: 'kafka', async: true },
        { from: 'code', to: 'redis', async: true },
      ],
    },
    diagramAlt:
      'FrameRush architecture: Next.js proxy, API gateway, identity, code and contest services, Redis, MongoDB, Kafka',
    diagramCaption:
      'Identity, code and contest each own a database; the gateway has none. Events are written in the same transaction as the change, relayed to Kafka, and consumed idempotently; poison messages go to a shared dead-letter topic. The one exception is user registration, whose event is saved just after the user is created.',
    flowTitle: 'A save, end to end',
    flow: [
      {
        title: 'Same-origin proxy',
        body: 'The browser calls /api/v1/code/save on its own origin. The Next.js proxy forwards it with a shared secret that vouches for the client IP, which the per-IP rate limits use.',
      },
      {
        title: 'Gateway checks the session',
        body: 'From the Redis session cache (~5 ms p95), or on a miss from identity-service. Then the per-user rate limit runs, and the gateway signs a 60-second Ed25519 token for that one service.',
      },
      {
        title: 'Write-behind save',
        body: 'code-service writes the edit to a Redis buffer and returns. Reads overlay the buffer, so users always see their latest edit; a flusher writes dirty projects to MongoDB every minute.',
      },
      {
        title: 'Events, exactly where they belong',
        body: 'Strikes, bans and submissions are saved to an outbox in the same transaction as the change. A relay publishes them to Kafka, keyed by user so each user’s events stay in order.',
      },
    ],
    decisions: [
      {
        ref: 'ADR 0010',
        title: 'Run untrusted code in a sandboxed frame, behind a strict CSP',
        context:
          'The editor runs code that users write, and admins and judges open other people’s entries. An inline srcdoc preview inherits the app’s CSP, so a strict policy would have blocked the user’s own scripts.',
        choice:
          'Previews load a separate page in an iframe sandboxed without allow-same-origin, so user code can’t reach the app’s cookies, storage or DOM. App pages get a nonce-based CSP with no unsafe-inline scripts. Contest entries can’t make network requests, and outside files are blocked unless the contest allows them.',
        tradeoff:
          'Every page renders per request to carry its nonce. The preview page still shares the app’s origin, so the sandbox is what isolates user code; a separate origin is the stronger next step.',
        rejected: [
          'A looser policy on editor and admin pages',
          'Hash-based CSP: pages render per request anyway',
        ],
      },
      {
        ref: 'ADR 0002',
        title: 'Validate sessions through a Redis cache with explicit revocation',
        context:
          'Session checks were 152 ms of the gateway’s 224 ms p95, and bans had to apply at once.',
        choice:
          'Cache validated sessions under a hash of the cookie for 5 minutes, jittered to 80–100%. Sign-out, bans and password changes delete entries directly instead of waiting for a TTL.',
        tradeoff:
          'Gateway p95 fell to 34 ms. Without Redis, the gateway falls back to a 30-second in-memory cache, so a ban made during an outage can take up to 30 s to apply.',
        rejected: [
          'Stateless JWTs: revocation needs a denylist anyway',
          'Trusting Better Auth’s 5-minute cookie cache',
        ],
      },
      {
        ref: 'ADR 0006',
        title: 'Buffer editor saves in Redis (write-behind)',
        context:
          'Writing every autosave to MongoDB would put the database on the hot path whenever a whole contest saves at once.',
        choice:
          'Saves go to a Redis hash and mark the project dirty in one MULTI. A flusher clears the mark only if the buffer still holds the version it wrote.',
        tradeoff:
          'Up to a minute of edits lives only in Redis. Fine for an editor with local IndexedDB copies; stricter products need AOF or synchronous writes.',
        rejected: ['A MongoDB write per save', 'Debouncing in the browser only'],
      },
      {
        ref: 'ADR 0008',
        title: 'Signed user tokens from the gateway to the services',
        context:
          'Services trusted plain x-user-* headers behind one shared secret that had already been misconfigured in production twice.',
        choice:
          'The gateway signs a 60-second EdDSA token per request, scoped to the receiving service. Only the gateway holds the private key; a mismatched key pair refuses to start. The token also carries the user’s role (ADR 0013), so no service keeps its own admin list.',
        tradeoff:
          'A leaked secret no longer lets anyone act as a user. The cost is one signature and one verification per request, tens of microseconds each.',
        rejected: [
          'HS256: any service could forge tokens',
          'mTLS: authenticates services, not users',
        ],
      },
      {
        ref: 'ADR 0014',
        title: 'Transactional outbox instead of publish-after-commit',
        context:
          'An event waiting for a retry was lost if the process stopped, so a ban could happen without the other services ever hearing about it.',
        choice:
          'Write the event to an outbox collection in the same MongoDB transaction as the change. A leased relay sends events in order and backs off on failure.',
        tradeoff:
          'No event is lost once its change commits. Delivery is at least once, which the consumers already dedupe by event ID. User registration is the exception: the auth library creates the user outside our transaction, so that event is saved right after.',
        rejected: [
          'Change streams: turns writes into events implicitly',
          'Embedding pending events in documents',
        ],
      },
      {
        ref: 'ADR 0007',
        title: 'A database per service, on one cluster',
        context:
          'Shared collections couple every schema change; a cluster per service costs too much.',
        choice:
          'ceditor_auth, ceditor_code and ceditor_contest live on one Atlas cluster. Only the owning service touches each one; everything else arrives as events or through the gateway.',
        tradeoff:
          'No cross-service joins: the admin view assembles a user from two services. The services share one cluster’s capacity.',
        rejected: ['One shared database', 'A cluster per service'],
      },
      {
        ref: 'ADR 0005',
        title: 'Contests in their own service',
        context:
          'code-service handled both the editor and contests, and submitting an entry read its strike count from the project.',
        choice:
          'contest-service owns contests, submissions and strikes in its own database, so submitting needs nothing from code-service. It publishes strike events, and code-service keeps a copy of the count for the admin view.',
        tradeoff:
          'The copied strike count is eventually consistent, normally milliseconds behind. In return, an entry can be submitted while code-service is down.',
        rejected: [
          'Asking code-service for strikes at submit time',
          'One service for two unrelated domains',
        ],
      },
      {
        ref: 'ADR 0009',
        title: 'Rate limits that keep working without Redis',
        context:
          'Limiters failed open when Redis died, so an outage, or an attacker causing one, switched off brute-force protection.',
        choice:
          'Count in memory while Redis is down. Add a per-email sign-in lockout and alert on every fallback.',
        tradeoff:
          'Limits are per instance during an outage, and anyone can lock an address for 15 minutes. Google sign-in is unaffected.',
        rejected: ['Fail closed: an outage takes down sign-in', 'Lockout per (email, IP)'],
      },
    ],
    results: {
      intro:
        'Every change was load-tested with k6 against the local stack, with each container capped at 0.5 CPU and 512 MB. v0 is the starting point; v5 is the latest version I load-tested.',
      items: [
        {
          label: 'Editor open, p95',
          before: 1870,
          after: 33,
          unit: 'ms',
          beforeLabel: '1.87 s',
          afterLabel: '33 ms',
        },
        {
          label: 'Contest autosave, p95',
          before: 1780,
          after: 195,
          unit: 'ms',
          beforeLabel: '1.78 s',
          afterLabel: '~195 ms',
        },
        { label: 'Gateway, p95', before: 224, after: 34, unit: 'ms' },
        { label: 'MongoDB queries per contest', before: 2916, after: 302, unit: '' },
        { label: 'Failed requests (editor load test)', before: 4.13, after: 0, unit: '%' },
        { label: 'Throughput', before: 24, after: 44.4, unit: 'req/s', higherIsBetter: true },
      ],
      note: 'Per-run details are published with the code:',
      source: {
        label: 'load-test results',
        href: `${BROWSER_EDITOR_REPO_URL}/tree/main/loadtest/results`,
      },
    },
    resilience: {
      intro:
        'Kafka, contest-service, identity-service and Redis were each taken down under load, one at a time.',
      rows: [
        {
          failure: 'Kafka',
          effect:
            'No impact on users. Events wait in the outbox and are delivered after it returns.',
        },
        {
          failure: 'contest-service',
          effect:
            'Only contest calls fail, and quickly. Editing and saving are unaffected. After a restart, calls fail for up to 10 s until the circuit breaker tries again.',
        },
        { failure: 'identity-service', effect: 'Signed-in users keep working on cached sessions.' },
        {
          failure: 'Redis',
          effect:
            'No errors: reads and saves fall back to MongoDB, and the gateway keeps sessions in memory. The first run had 98–100% errors.',
        },
      ],
    },
    contest: {
      intro:
        'A contest is more than a timer. The server enforces the rules, and people do the grading.',
      rows: [
        {
          title: 'Fair entries',
          body: 'Each participant gets exactly one entry. Submissions retry when the server is busy, and if a browser never submits, the server submits the last saved code. Entries can’t load files from other sites unless the contest allows it, so they can’t change after they’re submitted.',
        },
        {
          title: 'Server-side limits',
          body: 'The server measures the time taken and enforces a strike limit set for each contest. Typing, pasting and similarity signals are evidence for a reviewer, not an automatic verdict.',
        },
        {
          title: 'Manual grading',
          body: 'Judges are chosen per contest and score entries against a rubric, with the entry and the target side by side at desktop or mobile width.',
        },
        {
          title: 'Results',
          body: 'Ranked by average score, then the shorter time. They stay hidden until an admin publishes them, and can be exported as CSV.',
        },
        {
          title: 'Tested',
          body: 'In a local simulation with 100 users behind one IP address, no request was rate-limited and every participant ended with exactly one entry.',
        },
      ],
    },
    incidents: [
      {
        title: 'Cache stampede',
        found:
          'The first session cache used a fixed 60 s TTL, so every entry expired at once and the whole load hit identity-service together.',
        fix: 'Longer TTLs, jittered to 80–100%, and never past the session’s own expiry.',
      },
      {
        title: 'The mid-flush race',
        found:
          'A save that landed while the flusher was writing could be marked clean and never reach MongoDB.',
        fix: 'The dirty mark is cleared atomically, and only if the buffer still holds the version that was written.',
      },
      {
        title: 'Redis down, code-service hung',
        found: 'The failure test showed saves stuck waiting on Redis: 98–100% errors.',
        fix: 'Writes go through to MongoDB and reads skip the cache. A contentUpdatedAt check stops stale buffers from overwriting newer content when Redis returns. The gateway keeps sessions in memory for 30 s. The re-run had no errors.',
      },
      {
        title: 'Errors that hid the reason',
        found:
          'A save refused for its size told people to check their connection, and each service reported errors in its own format.',
        fix: 'One shared error handler. People see the real reason, and a failure on the server side shows a reference that leads to its log entry.',
      },
      {
        title: 'Gateway memory leak',
        found: 'The gateway crashed twice during the very first load test.',
        fix: 'Fixed the leak and the stale caches behind it in v1: zero restarts since.',
      },
      {
        title: 'The circuit breaker that never opened',
        found:
          'A test with an unreachable service returned 40 errors in a row, and the breaker never opened. The code-service fallback could also have made a failed save look successful.',
        fix: 'The breaker now opens when a service is unreachable and recovers by itself, and a failed save is always reported as failed.',
      },
      {
        title: 'The save that erased another save',
        found:
          'Pressing Save during an autosave could lose an edit. One route locked the project by name and the other by ID, so both could write at once.',
        fix: 'Both routes now share one lock per project, and a save waits briefly for the other to finish. A test reproduces the race.',
      },
      {
        title: 'Every heartbeat counted more than once',
        found:
          'During contests the editor reports typing activity every 15 seconds. The proxy failed on the empty 204 reply, so the editor thought each report was lost and sent it again. Typing 10 characters was recorded as 40.',
        fix: 'The proxy now passes empty replies through correctly, and the same test records 10.',
      },
    ],
    next: [
      'Put a custom domain in front so the browser calls the gateway directly and skips the Vercel hop that Cloudflare sometimes challenges.',
      'Add CAPTCHA after failed sign-ins instead of a hard lockout, alongside email verification.',
      'Move to private networking on a paid tier, keeping the signed tokens as the inner layer.',
      'Add automatic checks to support the judges: the submission.created.v1 event already exists for it.',
      'Load-test contests on the real hosting; the results here are from a local stack.',
    ],
  },
  {
    slug: 'careerpath',
    file: 'careerpath.md',
    summary:
      'Upload a resume and get evidenced skills, each traced to the line it came from, the gap to a target role, the shortest realistic path there and a week-by-week learning plan. Every number below comes from a script in the repository.',
    role: 'Solo: data pipeline, API, agent, frontend',
    timeline: 'Oct 2026 – present',
    scope: 'Turborepo monorepo · 321 tests · 7 eval reports, including a public benchmark',
    metrics: [
      {
        value: 19261,
        label: 'skills in the taxonomy',
        detail: '113,364 aliases from ESCO, O*NET, Wikidata and Stack Overflow',
      },
      {
        value: 60.7,
        decimals: 1,
        suffix: '%',
        label: 'matching precision',
        detail: 'public TechWolf benchmark, held-out test; 51.5% before',
      },
      {
        value: 5.2,
        decimals: 1,
        suffix: ' ms',
        label: 'path query p95',
        detail: 'recursive CTE over 2,070 role pairs',
      },
      {
        value: 400,
        suffix: '/s',
        label: 'reads at 25 ms p95',
        detail: 'on a 2-core laptop, with 0 failed requests',
      },
    ],
    problem: [
      'Skills-intelligence platforms sell IT services firms a picture of what their people know and where they could go next. The open versions are a keyword list or an LLM prompt: neither shows its evidence, and neither is measured.',
      'I wanted a small, open version where every claim is traceable: a skill is only kept if the model quotes the resume line it came from, every ranking is compared with a baseline, and the system stays useful when the free LLM quota runs out.',
      'Constraint: $0 and no credit card. Free hosting, free LLM tiers and no object storage, so every design choice had to survive quotas and sleeping hosts.',
    ],
    diagram: {
      nodes: [
        {
          id: 'browser',
          label: 'Browser',
          detail: 'upload · plan chat',
          kind: 'client',
          col: 0,
          row: 1,
        },
        { id: 'web', label: 'Next.js', detail: 'rewrites /api/*', kind: 'edge', col: 1, row: 1 },
        {
          id: 'api',
          label: 'Express API',
          detail: 'Zod contracts',
          kind: 'service',
          col: 2,
          row: 1,
        },
        { id: 'cache', label: 'Redis cache', detail: 'allkeys-lru', kind: 'store', col: 2, row: 2 },
        {
          id: 'pg',
          label: 'PostgreSQL 17',
          detail: 'pgvector · pg_trgm',
          kind: 'store',
          col: 3,
          row: 0,
        },
        {
          id: 'queue',
          label: 'Redis queue',
          detail: 'BullMQ · noeviction',
          kind: 'stream',
          col: 3,
          row: 1,
        },
        {
          id: 'worker',
          label: 'Worker',
          detail: 'extract · plan',
          kind: 'service',
          col: 4,
          row: 1,
        },
        {
          id: 'llm',
          label: 'LLM pool',
          detail: 'gpt-oss ×2 → Gemini',
          kind: 'external',
          col: 4,
          row: 2,
        },
        {
          id: 'taxonomy',
          label: 'Taxonomy',
          detail: 'ESCO · O*NET · SO',
          kind: 'external',
          col: 4,
          row: 0,
        },
      ],
      edges: [
        { from: 'browser', to: 'web', label: 'same origin' },
        { from: 'web', to: 'api', label: 'cookie' },
        { from: 'api', to: 'cache', label: 'gap · paths' },
        { from: 'api', to: 'pg', label: 'source of truth' },
        { from: 'api', to: 'queue', label: 'enqueue' },
        { from: 'queue', to: 'worker', async: true },
        { from: 'worker', to: 'llm', label: 'circuit breaker', async: true },
        { from: 'worker', to: 'pg', async: true },
        { from: 'taxonomy', to: 'pg', label: 'import', async: true },
      ],
    },
    diagramAlt:
      'CareerPath architecture: Next.js web app, Express API, Redis cache, Redis queue, worker, LLM pool, PostgreSQL, skills taxonomy',
    diagramCaption:
      'One codebase runs as API, worker or both (ROLE=api|worker|all), because free hosting has no separate worker. Postgres is the source of truth; Redis only delivers jobs, and a sweeper re-queues anything stuck for 15 minutes.',
    flowTitle: 'From resume to plan',
    flow: [
      {
        title: 'Redact, then extract',
        body: 'The worker reads the PDF, DOCX or text and strips emails, phone numbers and links before any model call. The LLM returns skills and jobs, each with a verbatim quote.',
      },
      {
        title: 'Drop what the resume doesn’t say',
        body: 'Any skill whose quote isn’t in the resume is discarded. The rest map onto the taxonomy in measurable tiers: exact alias, then trigram, then embedding, else kept as unmatched.',
      },
      {
        title: 'Gap and paths',
        body: 'The gap groups alternatives so one is enough and credits narrower skills toward broader ones. Paths come from a recursive SQL query over a weighted graph of career moves, p50 under 3 ms.',
      },
      {
        title: 'Agent, then validator',
        body: 'A hand-written tool loop fetches the profile, paths and gap, then submits a plan. A validator rejects ungrounded skills, unscheduled essentials and plans over budget, and the model gets up to two repairs.',
      },
    ],
    decisions: [
      {
        ref: 'Evidence',
        title: 'Every skill must quote its resume line',
        context: 'An LLM asked for skills will happily list ones the resume never mentions.',
        choice:
          'The model must return a verbatim quote for each skill, and anything whose quote isn’t found in the resume is dropped before matching.',
        tradeoff:
          'Unsupported evidence quotes fell to 0%. A few implied skills are lost, which recall absorbs: 94.2%.',
        rejected: ['Trusting the model’s list', 'Keyword matching alone (89.8% F1)'],
      },
      {
        ref: 'Matching',
        title: 'Match skills in tiers, strictest first',
        context:
          'Resumes name the same skill in many ways, but a loose match invents skills: “Grafana” is not “Grafana Loki”.',
        choice:
          'Try an exact alias, then trigram similarity of at least 0.8, then the nearest gte-small embedding at 0.92 or above, only for what the earlier tiers missed. Thresholds and the embedding model were chosen on the validation files of a public benchmark (TechWolf, ESCO-labelled job-posting sentences), and the test files were scored once.',
        tradeoff:
          'Precision 51.5% → 60.7% and recall 27.2% → 37.1% on the held-out test. Merging 74 reviewed duplicate skills helped as much as any threshold. The matcher still misses many skills: it prefers no answer to a wrong one.',
        rejected: [
          'Forcing every mention to its nearest skill',
          'An LLM reranker: lost on validation with gpt-oss-20b and -120b, tied with Gemini',
          'JobBERT-v2 for titles: +190 MB, over the 512 MB server',
        ],
      },
      {
        ref: 'Graph',
        title: 'Recursive CTE in Postgres, not Neo4j',
        context: 'About 50 roles and ~300 career moves: a small graph.',
        choice:
          'Paths are a recursive SQL query, benchmarked against precomputed all-pairs paths, in the database that already holds everything else. Each move costs −ln(strength), so the cheapest path is the one whose strengths multiply to the highest value.',
        tradeoff: '5.2 ms p95 and one fewer system to run. A much larger graph would revisit this.',
        rejected: ['Neo4j: another system for 2,070 role pairs'],
      },
      {
        ref: 'Queues',
        title: 'Two Redis instances with opposite eviction policies',
        context: 'BullMQ must never lose a key to eviction; a cache must evict.',
        choice:
          'Queue: AOF persistence and noeviction. Cache: allkeys-lru with no persistence. Postgres resumes.status stays the source of truth.',
        tradeoff: 'Two instances to run locally. In exchange, cache pressure can never drop a job.',
        rejected: ['One Redis for both', 'RabbitMQ: no job status, dedupe or rate limits built in'],
      },
      {
        ref: 'Agent',
        title: 'A hand-written tool loop with a strict validator',
        context: 'A one-shot prompt produced 0 of 8 valid plans.',
        choice:
          'The model calls tools for the data it needs and submits a plan. Code rejects anything ungrounded and the model repairs it; the AI SDK is only the provider layer.',
        tradeoff:
          '24 of 24 valid plans over three paced runs, against 20 of 24 for a draft-and-repair pipeline, at about 2.3 times the calls. It does not schedule more essentials than draft + repair: an earlier lead did not hold up when rerun.',
        rejected: ['One-shot prompting', 'LangGraph: deferred to v2 for approvals'],
      },
      {
        ref: 'Capacity',
        title: 'Treat free LLM quotas as a failure mode',
        context:
          'One eval run spent the whole day’s Groq quota, and the live site fell back to keywords for the rest of the window.',
        choice:
          'A model chain with a Redis-shared circuit breaker that reads retry-after, a rolling 24-hour token budget, per-user token caps and separate eval budgets.',
        tradeoff:
          'Degraded results are marked and upgraded automatically once a model is free. Users see a retry time instead of an error.',
        rejected: ['Failing the job when the quota runs out', 'Paying for capacity'],
      },
      {
        ref: 'Privacy',
        title: 'Store only redacted text',
        context:
          'Free LLM tiers may train on inputs, and there’s no object storage on the free tier.',
        choice:
          'File bytes live in Postgres only until parsed, then only redacted text is kept. Resume text never goes to Gemini; plans send it only derived skills.',
        tradeoff:
          'No contact details at rest. Re-parsing an original file isn’t possible, so the same upload reuses its stored result.',
        rejected: ['Object storage for originals', 'Sending raw resumes to any provider'],
      },
      {
        ref: 'Access',
        title: 'Google sign-in with a bot check',
        context:
          'The site is free and open to any Google account, but everyone shares one LLM quota.',
        choice:
          'Google OAuth with PKCE, so no passwords are stored. Cloudflare Turnstile is verified on the server before the redirect to Google, and new accounts are capped per day and per IP address.',
        tradeoff:
          'If Cloudflare is unreachable, sign-in goes through and is logged. That suits a free demo; with paid resources behind it, the check should block instead. Someone with many Google accounts is slowed, not stopped.',
        rejected: ['Passwords', 'Blocking sign-in when the bot check is down'],
      },
    ],
    results: {
      intro:
        'Each method was compared with a baseline on the same data, with choices made on validation data and the test split scored once. Skill matching uses a public benchmark; the rest uses small samples (8 fictional resumes, 40 anonymised career histories), so read those as evidence for design choices.',
      items: [
        {
          label: 'API reads at 400/s, p95',
          before: 789,
          after: 24.8,
          unit: 'ms',
          beforeLabel: '789 ms',
          afterLabel: '24.8 ms',
        },
        {
          label: 'Skill matching precision, public benchmark',
          before: 51.5,
          after: 60.7,
          unit: '%',
          higherIsBetter: true,
          beforeLabel: '51.5%',
          afterLabel: '60.7%',
        },
        {
          label: 'Valid learning plans',
          before: 0,
          after: 100,
          unit: '%',
          higherIsBetter: true,
          beforeLabel: '0/8 one-shot',
          afterLabel: '24/24 agent',
        },
        {
          label: 'Next move, hit@3 (Jaccard-similarity baseline)',
          before: 18.2,
          after: 39.4,
          unit: '%',
          higherIsBetter: true,
          beforeLabel: '18.2% hit@3',
          afterLabel: '39.4% hit@3',
        },
        {
          label: 'Right current role first',
          before: 6.8,
          after: 67.0,
          unit: '%',
          higherIsBetter: true,
          beforeLabel: '6.8% skills only',
          afterLabel: '67.0%',
        },
      ],
      note: 'Many differences between methods sit inside their 95% intervals. The full reports give them:',
      source: { label: 'eval reports', href: `${CAREERPATH_REPO_URL}/tree/main/docs` },
    },
    resilience: {
      intro: 'When something runs out or goes down, users get a worse answer, never an error page.',
      rows: [
        {
          failure: 'Every LLM benched',
          effect:
            'Extraction falls back to keywords and plans to the rule-based planner, marked degraded.',
        },
        {
          failure: 'Model comes back',
          effect:
            'A delayed upgrade job reruns degraded work. Plans with revisions are never rewritten under the user.',
        },
        {
          failure: 'Redis down',
          effect: 'Limiters and the token budget count in memory, so the caps still hold.',
        },
        {
          failure: 'Job lost in Redis',
          effect: 'Postgres status is the truth: a sweeper re-queues resumes stuck for 15 minutes.',
        },
      ],
    },
    incidents: [
      {
        title: 'An eval drained production',
        found: 'A full plan eval ran on the production key and spent the day’s Groq quota.',
        fix: 'Evals use their own model or key and refuse a production model without --production-model. Published numbers name the model they measured.',
      },
      {
        title: 'Skills barely identify a role',
        found: 'Guessing the current role from skills alone was right first only 6.8% of the time.',
        fix: 'Rank by job title first with skills as support (67.0%), and ask the user when unsure.',
      },
      {
        title: '789 ms at 400 reads/s',
        found: 'Read stress showed p95 collapsing past 200 req/s on the laptop.',
        fix: 'A profiled fix brought it to 24.8 ms at the same rate, about 70% more capacity.',
      },
      {
        title: 'Gemini rejected the plan schema',
        found:
          '"Too many states for serving": the schema’s length limits were too complex for the fallback model.',
        fix: 'Every provider gets the schema without limits, and the server enforces them instead.',
      },
      {
        title: 'The career graph was not a forecast',
        found:
          'On 117 real job moves from the public JobHop dataset, the hand-built graph ranked the actual next role in its top 3 only 11.6% of the time, below plain popularity (28.2%).',
        fix: 'Most real moves are lateral or step down, which the graph leaves out on purpose. The app now calls them suggested next moves, not common ones.',
      },
      {
        title: 'A switch that would have run the losing model',
        found:
          'Turning the LLM reranker on would have reused the extraction models, so production would have reranked with the model that lost on validation.',
        fix: 'A separate RERANK_PROVIDER setting picks the reranking model. The reranker stays off, since no model beat the plain threshold beyond noise.',
      },
    ],
    next: [
      'Grow the eval sets beyond 8 resumes and 40 histories, with reviewers outside the build process; the next-role numbers rest on 33 held-out moves.',
      'A title encoder trained on job titles, such as JobBERT-v2, once the server has the memory for it.',
      'LangGraph for plan approvals, deferred from v1 on purpose.',
      'Skill validation from quizzes and GitHub activity, not only resume text.',
      'A manager and staffing view over many profiles.',
    ],
  },
];

export function findCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
