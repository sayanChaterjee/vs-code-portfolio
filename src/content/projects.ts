export interface ProjectMedia {
  cover: { src: string; alt: string };
  video?: { mp4: string; webm?: string; poster: string };
  gallery?: readonly { src: string; alt: string }[];
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  brief: string;
  period: string;
  status?: string;
  stack: readonly string[];
  points: readonly string[];
  live?: string;
  repo?: string;
  private?: boolean;
  media: ProjectMedia;
}

export const BROWSER_EDITOR_REPO_URL = 'https://github.com/sayanChaterjee/browser-editor';
export const CAREERPATH_REPO_URL = 'https://github.com/sayanChaterjee/career_path';

export const projects: readonly Project[] = [
  {
    slug: 'browser-editor',
    name: 'FrameRush',
    tagline:
      'A browser-based HTML/CSS/JS editor with timed coding contests, built as an event-driven microservice system.',
    brief: 'Browser-based HTML/CSS/JS editor with live preview and timed coding contests.',
    period: 'Jan 2026 – Mar 2026',
    stack: [
      'Next.js',
      'TypeScript',
      'Express',
      'Kafka',
      'Redis',
      'MongoDB',
      'Docker',
      'k6',
      'Prometheus',
    ],
    points: [
      'Four TypeScript microservices (gateway, identity, code, contest) with separate databases for identity, code and contest, talking over Kafka with versioned event contracts, idempotent consumers and a dead-letter topic.',
      'Gateway p95 latency cut 85% (224 → 34 ms) with a Redis session cache that is cleared explicitly, so bans apply immediately rather than when a cache entry expires.',
      'Cut autosave p95 from 1.78 s to ~195 ms and MongoDB queries 9.7× for 100 simulated users by removing a database read from every save, caching sessions in Redis and fixing a gateway memory leak.',
      'Failure-injection tests under load: a Redis outage went from 100% save failures to none, via MongoDB fallbacks and an in-memory session cache.',
      'Timed contests with per-contest judges, rubric scoring, published rankings and CSV export.',
    ],
    live: 'https://browser-editor-cyan.vercel.app',
    repo: BROWSER_EDITOR_REPO_URL,
    media: {
      cover: { src: '/projects/browser-editor/home.jpg', alt: 'FrameRush home page' },
      video: {
        mp4: '/projects/browser-editor/demo.mp4',
        webm: '/projects/browser-editor/demo.webm',
        poster: '/projects/browser-editor/poster.jpg',
      },
      gallery: [
        {
          src: '/projects/browser-editor/editor.jpg',
          alt: 'FrameRush editor with HTML on the left and the live preview on the right',
        },
        {
          src: '/projects/browser-editor/admin.jpg',
          alt: 'Contest entries with each student’s rank, score, time and strikes',
        },
        {
          src: '/projects/browser-editor/home.jpg',
          alt: 'FrameRush home page with an example contest: the code, your page, the target and a clock',
        },
      ],
    },
  },
  {
    slug: 'careerpath',
    name: 'CareerPath',
    tagline:
      'Turns a resume into evidenced skills, measures the gap to a target role and plans the shortest realistic route there.',
    brief: 'Turns a resume into evidenced skills, a skill gap and a week-by-week learning plan.',
    period: 'Oct 2026 – Present',
    status: 'In progress',
    stack: [
      'Next.js',
      'TypeScript',
      'Express',
      'PostgreSQL',
      'pgvector',
      'Redis',
      'BullMQ',
      'LLMs',
    ],
    points: [
      'Hybrid LLM + keyword skill extraction with schema-validated JSON, processed asynchronously on a Redis-backed job queue.',
      'A 19,261-skill taxonomy merged from ESCO, O*NET, Wikidata and Stack Overflow, with 113,364 aliases and 74 reviewed duplicates merged.',
      'Skill matching measured on a public benchmark: precision 51.5% → 60.7% with thresholds chosen on validation data; an LLM reranker, public move counts and JobBERT-v2 were tested and rejected with numbers.',
      'Career paths ranked over a weighted role graph with recursive SQL, at 5.2 ms p95 per query.',
      'A tool-calling agent with a validator writes week-by-week learning plans (24 of 24 valid over three runs); the API serves 400 reads/s at 25 ms p95.',
    ],
    live: 'https://career-path-eight-eta.vercel.app',
    repo: CAREERPATH_REPO_URL,
    media: {
      cover: { src: '/projects/careerpath/home.jpg', alt: 'CareerPath home page' },
      video: {
        mp4: '/projects/careerpath/demo.mp4',
        webm: '/projects/careerpath/demo.webm',
        poster: '/projects/careerpath/poster.jpg',
      },
      gallery: [
        {
          src: '/projects/careerpath/profile.jpg',
          alt: 'CareerPath profile: the current role, each skill highlighted on the resume line that proves it, and suggested next moves',
        },
        {
          src: '/projects/careerpath/role.jpg',
          alt: 'Routes from Backend Developer to Software Architect, with the strength of each move and how much of each role is covered',
        },
        {
          src: '/projects/careerpath/plan.jpg',
          alt: 'Skills the target role needs and the week-by-week learning plan, with suggested changes to ask for',
        },
        {
          src: '/projects/careerpath/home.jpg',
          alt: 'CareerPath home page with an example resume and the skills each line proves',
        },
      ],
    },
  },
];
