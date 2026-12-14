'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';

import { useShell } from '@/components/shell/ShellProvider';
import { cn } from '@/lib/cn';

interface AutoplayVideoProps {
  mp4: string;
  webm?: string;
  poster: string;
  className?: string;
}

export function AutoplayVideo({ mp4, webm, poster, className }: AutoplayVideoProps) {
  const { editorRef } = useShell();
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { root: editorRef.current, threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [editorRef, reduce]);

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden
      tabIndex={-1}
      className={cn('block size-full object-cover object-top', className)}
    >
      {webm && <source src={webm} type="video/webm" />}
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
