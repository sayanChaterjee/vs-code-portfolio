export type FileLanguage = 'TypeScript JSX' | 'HTML' | 'CSS' | 'JavaScript' | 'Markdown' | 'PDF';

export interface EditorFile {
  name: string;
  path: string;
  icon: string;
  language: FileLanguage;
  folder: readonly string[];
  description: string;
  subfolder?: string;
}

export const files = [
  {
    name: 'home.tsx',
    path: '/',
    icon: '/logos/react_icon.svg',
    language: 'TypeScript JSX',
    folder: ['src', 'app'],
    description: 'Introduction',
  },
  {
    name: 'about.html',
    path: '/about',
    icon: '/logos/html_icon.svg',
    language: 'HTML',
    folder: ['src', 'pages'],
    description: 'Who I am and what I focus on',
  },
  {
    name: 'contact.css',
    path: '/contact',
    icon: '/logos/css_icon.svg',
    language: 'CSS',
    folder: ['src', 'styles'],
    description: 'Ways to reach me',
  },
  {
    name: 'projects.js',
    path: '/projects',
    icon: '/logos/js_icon.svg',
    language: 'JavaScript',
    folder: ['src', 'data'],
    description: 'Things I have built',
  },
  {
    name: 'skills.md',
    path: '/skills',
    icon: '/logos/markdown_icon.svg',
    language: 'Markdown',
    folder: ['docs'],
    description: 'Languages, frameworks and tools',
  },
  {
    name: 'resume.pdf',
    path: '/resume',
    icon: '/logos/pdf_icon.svg',
    language: 'PDF',
    folder: ['public'],
    description: 'Preview and download my resume',
  },
  {
    name: 'browser-editor.md',
    path: '/projects/browser-editor',
    icon: '/logos/markdown_icon.svg',
    language: 'Markdown',
    folder: ['docs', 'case-studies'],
    description: 'Case study: event-driven microservices for a browser code editor',
    subfolder: 'case-studies',
  },
  {
    name: 'careerpath.md',
    path: '/projects/careerpath',
    icon: '/logos/markdown_icon.svg',
    language: 'Markdown',
    folder: ['docs', 'case-studies'],
    description: 'Case study: resume skills, career paths and an AI planning agent',
    subfolder: 'case-studies',
  },
] as const satisfies readonly EditorFile[];

export const defaultTabs: readonly string[] = files
  .filter((file: EditorFile) => !file.subfolder)
  .map((file) => file.path);

export function findFile(pathname: string): EditorFile | undefined {
  return files.find((file) => file.path === pathname);
}
