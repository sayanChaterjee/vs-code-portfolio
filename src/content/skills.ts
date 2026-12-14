import type { IconType } from 'react-icons';
import {
  SiApachekafka,
  SiFastapi,
  SiGithubactions,
  SiHuggingface,
  SiJavascript,
  SiJest,
  SiK6,
  SiLinux,
  SiOpenjdk,
  SiPrometheus,
  SiRedis,
} from 'react-icons/si';
import {
  TbApi,
  TbBolt,
  TbChartDots3,
  TbDatabaseSearch,
  TbKey,
  TbSparkles,
  TbSql,
  TbStack2,
  TbTopologyStar3,
} from 'react-icons/tb';

export type SkillCategory =
  | 'Languages'
  | 'Frontend'
  | 'Backend'
  | 'Data & Messaging'
  | 'Cloud & DevOps'
  | 'AI & ML'
  | 'Testing & Observability';

export interface Skill {
  name: string;
  category: SkillCategory;
  logo?: string;
  mono?: boolean;
  icon?: IconType;
  color?: string;
}

export const skillCategories: readonly SkillCategory[] = [
  'Languages',
  'Frontend',
  'Backend',
  'Data & Messaging',
  'Cloud & DevOps',
  'AI & ML',
  'Testing & Observability',
];

export const skills: readonly Skill[] = [
  { name: 'TypeScript', category: 'Languages', logo: '/skills/typescript.svg' },
  { name: 'JavaScript', category: 'Languages', icon: SiJavascript, color: '#f7df1e' },
  { name: 'Python', category: 'Languages', logo: '/skills/python.svg' },
  { name: 'Java', category: 'Languages', icon: SiOpenjdk, color: '#ed8b00' },
  { name: 'C++', category: 'Languages', logo: '/skills/c++.svg' },
  { name: 'SQL', category: 'Languages', icon: TbSql, color: '#4f9ddf' },

  { name: 'React', category: 'Frontend', logo: '/skills/react.svg' },
  { name: 'Next.js', category: 'Frontend', logo: '/skills/nextjs.svg', mono: true },
  { name: 'Tailwind CSS', category: 'Frontend', logo: '/skills/tailwindcss.svg' },
  { name: 'Redux', category: 'Frontend', logo: '/skills/redux.svg' },

  { name: 'Node.js', category: 'Backend', logo: '/skills/node-js.svg' },
  { name: 'Express', category: 'Backend', logo: '/skills/express-js.svg', mono: true },
  { name: 'FastAPI', category: 'Backend', icon: SiFastapi, color: '#009688' },
  { name: 'REST APIs', category: 'Backend', icon: TbApi },
  { name: 'Microservices', category: 'Backend', icon: TbTopologyStar3 },
  { name: 'Event-Driven Architecture', category: 'Backend', icon: TbBolt },
  { name: 'JWT', category: 'Backend', logo: '/skills/jwt.svg' },
  { name: 'OAuth', category: 'Backend', icon: TbKey },

  { name: 'PostgreSQL', category: 'Data & Messaging', logo: '/skills/postgresql.svg' },
  { name: 'MongoDB', category: 'Data & Messaging', logo: '/skills/mongodb.svg' },
  { name: 'MySQL', category: 'Data & Messaging', logo: '/skills/my-sql.svg' },
  { name: 'Redis', category: 'Data & Messaging', icon: SiRedis, color: '#ff4438' },
  { name: 'Kafka', category: 'Data & Messaging', icon: SiApachekafka, color: 'var(--fg-strong)' },
  { name: 'Query Optimization', category: 'Data & Messaging', icon: TbDatabaseSearch },

  { name: 'AWS', category: 'Cloud & DevOps', logo: '/skills/aws.svg' },
  { name: 'Docker', category: 'Cloud & DevOps', logo: '/skills/docker.svg' },
  { name: 'Docker Compose', category: 'Cloud & DevOps', icon: TbStack2, color: '#2496ed' },
  { name: 'GitHub Actions', category: 'Cloud & DevOps', icon: SiGithubactions, color: '#2088ff' },
  { name: 'Git', category: 'Cloud & DevOps', logo: '/skills/git.svg' },
  { name: 'GitHub', category: 'Cloud & DevOps', logo: '/skills/github.svg', mono: true },
  { name: 'Linux', category: 'Cloud & DevOps', icon: SiLinux, color: '#fcc624' },

  { name: 'LLM APIs', category: 'AI & ML', icon: TbSparkles },
  { name: 'PyTorch', category: 'AI & ML', logo: '/skills/pytorch.svg' },
  { name: 'LightGBM', category: 'AI & ML', icon: TbChartDots3, color: '#7fbf3f' },
  { name: 'DistilBERT', category: 'AI & ML', icon: SiHuggingface, color: '#ffd21e' },
  { name: 'NumPy', category: 'AI & ML', logo: '/skills/numpy.svg' },
  { name: 'Pandas', category: 'AI & ML', logo: '/skills/pandas.svg' },

  { name: 'Jest', category: 'Testing & Observability', icon: SiJest, color: '#c21325' },
  { name: 'k6', category: 'Testing & Observability', icon: SiK6, color: '#7d64ff' },
  { name: 'Prometheus', category: 'Testing & Observability', icon: SiPrometheus, color: '#e6522c' },
  { name: 'Selenium', category: 'Testing & Observability', logo: '/skills/selenium.svg' },
];
