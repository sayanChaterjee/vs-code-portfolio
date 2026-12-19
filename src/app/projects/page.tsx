import type { Metadata } from 'next';

import { Projects } from '@/components/views/Projects';
import { projects } from '@/content/projects';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'FrameRush and CareerPath: event-driven microservices and an AI career mobility engine by Sayan Chatterjee.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return <Projects projects={projects} />;
}
