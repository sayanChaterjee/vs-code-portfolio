import Link from 'next/link';
import { VscArrowRight, VscGithubAlt, VscLinkExternal, VscLock } from 'react-icons/vsc';

import type { Project } from '@/content/projects';
import { button } from '@/lib/button';

export function ProjectLinks({ project, caseStudy }: { project: Project; caseStudy?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {caseStudy && (
        <Link href={`/projects/${project.slug}`} className={button.primary}>
          Case study <VscArrowRight aria-hidden />
        </Link>
      )}
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={caseStudy ? button.secondary : button.primary}
        >
          Live site <VscLinkExternal aria-hidden />
        </a>
      )}
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className={button.secondary}
        >
          <VscGithubAlt aria-hidden /> Source
        </a>
      )}
      {!project.repo && project.private && (
        <span className="inline-flex items-center gap-2 px-2 text-sm text-muted">
          <VscLock aria-hidden /> Private repo
        </span>
      )}
    </div>
  );
}
