'use client';

import Image from 'next/image';
import { VscPlay } from 'react-icons/vsc';

import { AutoplayVideo } from '@/components/ui/AutoplayVideo';
import type { Project } from '@/content/projects';

interface DemoFrameProps {
  project: Project;
  onOpen: () => void;
  autoplay?: boolean;
  priority?: boolean;
}

export function DemoFrame({ project, onOpen, autoplay, priority }: DemoFrameProps) {
  const { video, cover } = project.media;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Watch demo: ${project.name}`}
      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-card transition-colors hover:border-line-strong"
    >
      {autoplay && video ? (
        <AutoplayVideo {...video} />
      ) : (
        <Image
          src={cover.src}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1120px) 36rem, 100vw"
          className="object-cover object-top"
        />
      )}
      <span className="absolute bottom-4 left-4 inline-flex h-11 items-center gap-2 rounded-lg border border-line-strong bg-deep px-4 text-[15px] text-fg transition-colors group-hover:bg-raised">
        <VscPlay aria-hidden /> Watch demo
      </span>
    </button>
  );
}
