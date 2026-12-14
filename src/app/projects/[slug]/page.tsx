import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CaseStudy } from '@/components/views/CaseStudy';
import { caseStudies, findCaseStudy } from '@/content/caseStudies';
import { projects } from '@/content/projects';

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

function load(slug: string) {
  const study = findCaseStudy(slug);
  const project = projects.find((p) => p.slug === slug);
  return study && project ? { study, project } : null;
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = load(slug);
  if (!entry) return {};
  const title = `${entry.project.name} case study`;
  return {
    title,
    description: entry.study.summary,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title, description: entry.study.summary, type: 'article' },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const entry = load(slug);
  if (!entry) notFound();

  const index = caseStudies.findIndex((study) => study.slug === slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const siblingProject = projects.find((p) => p.slug === next?.slug);
  const sibling =
    next && siblingProject && next.slug !== slug
      ? { slug: next.slug, name: siblingProject.name, file: next.file }
      : undefined;

  return <CaseStudy study={entry.study} project={entry.project} sibling={sibling} />;
}
