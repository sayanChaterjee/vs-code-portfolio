export const profile = {
  name: 'Sayan Chatterjee',
  firstName: 'Sayan',
  lastName: 'Chatterjee',
  handle: 'devch',
  role: 'Full Stack Developer',
  location: 'Kolkata, India',
  timeZone: 'Asia/Kolkata',
  email: 'chatterjeesayan1009@gmail.com',
  tagline: 'Full stack · Distributed systems · AI engineering',
  intro:
    'Full Stack Developer in Kolkata. I build event-driven microservices, full-stack web apps and AI products, and I measure what I ship.',
  highlights: [
    { name: 'SIH 2025', detail: 'Finalist' },
    { name: 'Code Relay 3.0', detail: 'Winner' },
    { name: 'CICBA', detail: 'Researcher' },
    { name: 'GDGoC', detail: 'Organizer' },
  ],
  github: { username: 'sayanChaterjee', url: 'https://github.com/sayanChaterjee' },
  linkedin: 'https://www.linkedin.com/in/sayan-chatterjee-devch/',
  leetcode: { username: 'dev_Ch_09', url: 'https://leetcode.com/u/dev_Ch_09/' },
} as const;

export const resume = {
  driveUrl: 'https://drive.google.com/file/d/1E23jNJdhora22o952roSTmi0DzWruhy2/view?usp=sharing',
  fileName: 'SayanChatterjee_Resume.pdf',
} as const;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vs-code-portfolio-rho.vercel.app'
)
  .trim()
  .replace(/\/+$/, '');

export const focusAreas = [
  {
    title: 'Full Stack Development',
    body: 'Responsive, scalable web apps with Next.js, TypeScript and Node.js.',
  },
  {
    title: 'Distributed Systems',
    body: 'Event-driven microservices over Kafka, Redis caching and a database per service.',
  },
  {
    title: 'Cloud & DevOps',
    body: 'Docker, AWS and CI/CD, load-tested with k6 and observed with Prometheus.',
  },
  {
    title: 'AI Engineering',
    body: 'LLM features with schema-validated output, plus LightGBM and PyTorch models.',
  },
  {
    title: 'Competitive Programming',
    body: 'Solving algorithmic problems with speed and accuracy.',
  },
] as const;

export interface Experience {
  role: string;
  organization: string;
  context?: string;
  period: string;
  location?: string;
  points: readonly string[];
}

export const experience: readonly Experience[] = [
  {
    role: 'Undergraduate Researcher',
    organization: 'Paper presented at CICBA',
    context: 'Computational Intelligence in Communications and Business Analytics',
    period: 'Jan 2026 – Sep 2026',
    points: [
      'Second author of “Photochemistry-Guided Predictive Analytics for 24-Hour O₃/NO₂ Forecasting in Delhi”.',
      'Owned the data pipeline that fused sensor, CAMS and satellite data into 106,807 hourly samples.',
      'Built the pooled LightGBM model reaching R² of 0.72 (O₃) and 0.60 (NO₂), cutting RMSE by 28% versus the CAMS forecast.',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    organization: 'Offbeat',
    context: 'Travel & skill-driven community platform',
    period: 'Jun 2025 – Sep 2025',
    location: 'Remote',
    points: [
      'Primary developer (83% of commits) of a travel-tech SaaS app, owning its API layer and component design.',
      'Shipped dual user and organization auth on FastAPI and Supabase (PostgreSQL) with JWT refresh, role-based access and protected routes.',
      'Built the server-state caching layer that cut redundant API calls by 60%, and the trip analytics dashboards.',
    ],
  },
];

export const education = {
  school: 'Kalyani Government Engineering College',
  degree: 'B.Tech in Computer Science & Engineering',
  period: 'Aug 2023 – Jun 2027',
  location: 'Kalyani, India',
  grade: 'CGPA 8.5 / 10',
} as const;

export interface Achievement {
  title: string;
  detail: string;
}

export const achievements: readonly Achievement[] = [
  { title: 'SIH 2025 Finalist', detail: 'Top 1% nationally on an ISRO problem statement.' },
  { title: 'Code Relay 3.0 Winner', detail: '1st place at IIT Bhubaneswar.' },
  {
    title: 'Amazon ML Challenge 2026',
    detail: 'Ranked 1756 nationally with an entity-resolution pipeline scoring 0.972 F0.5.',
  },
  {
    title: 'Published researcher',
    detail: 'Second author of an air-quality forecasting paper presented at CICBA.',
  },
  {
    title: 'GDG on Campus Organizer',
    detail: 'Led logistics and mentorship for KGEC’s Binary hackathon with 500+ participants.',
  },
  {
    title: 'Open source',
    detail: 'Bug-fix pull requests to Open Food Facts, the global open food database.',
  },
];
