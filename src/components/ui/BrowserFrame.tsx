'use client';

import Image from 'next/image';
import { VscPlay } from 'react-icons/vsc';

import { AutoplayVideo } from '@/components/ui/AutoplayVideo';
import type { Project } from '@/content/projects';

export function BrowserFrame({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { video, gallery } = project.media;
  const cover = gallery?.[0];

  return (
    <div className="group/frame relative overflow-hidden rounded-xl border border-line bg-editor shadow-[0_24px_60px_-24px_rgb(0_0_0/0.6)]">
      <div className="flex items-center gap-3 border-b border-line bg-sidebar px-3 py-2">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="min-w-0 flex-1 truncate rounded-md bg-editor px-3 py-1 text-center font-mono text-[11px] text-muted">
          {project.previewUrl}
        </span>
      </div>

      <button
        type="button"
        onClick={onOpen}
        aria-label={`Watch the ${project.name} demo`}
        className="relative block aspect-[16/10] w-full overflow-hidden"
      >
        <span className="block size-full transition-transform duration-700 ease-out group-hover/frame:scale-[1.03]">
          {video ? (
            <AutoplayVideo {...video} />
          ) : cover ? (
            <Image
              src={cover.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="object-cover object-top"
            />
          ) : null}
        </span>
        <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover/frame:bg-black/35">
          <span className="flex translate-y-2 items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-fg opacity-0 shadow-lg transition-all duration-300 group-hover/frame:translate-y-0 group-hover/frame:opacity-100 group-focus-visible/frame:opacity-100">
            <VscPlay aria-hidden /> Watch demo
          </span>
        </span>
      </button>
    </div>
  );
}
