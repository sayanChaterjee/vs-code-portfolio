'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { useEffect, useRef, useSyncExternalStore, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { VscChevronLeft, VscChevronRight, VscClose } from 'react-icons/vsc';

export type LightboxItem =
  | { kind: 'video'; mp4: string; webm?: string; poster: string; title: string }
  | { kind: 'image'; src: string; alt: string };

interface LightboxProps {
  items: readonly LightboxItem[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
}

const noopSubscribe = () => () => {};

export function Lightbox({ items, index, onIndexChange }: LightboxProps) {
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {index !== null && items[index] && (
        <LightboxDialog items={items} index={index} onIndexChange={onIndexChange} />
      )}
    </AnimatePresence>,
    document.body,
  );
}

function LightboxDialog({
  items,
  index,
  onIndexChange,
}: {
  items: readonly LightboxItem[];
  index: number;
  onIndexChange: (index: number | null) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const item = items[index]!;
  const many = items.length > 1;

  const go = (delta: number) => onIndexChange((index + delta + items.length) % items.length);
  const close = () => onIndexChange(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previous?.focus?.();
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      close();
    } else if (event.key === 'ArrowRight' && many) {
      go(1);
    } else if (event.key === 'ArrowLeft' && many) {
      go(-1);
    } else if (event.key === 'Tab') {
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button, video[controls]');
      if (!focusable?.length) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const label = item.kind === 'video' ? item.title : item.alt;

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={close} aria-hidden />

      <div className="absolute top-4 right-4 flex items-center gap-3 text-sm text-white/70">
        {many && (
          <span className="font-mono text-xs tabular-nums">
            {index + 1} / {items.length}
          </span>
        )}
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Close preview"
          className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
        >
          <VscClose size={18} aria-hidden />
        </button>
      </div>

      {many && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous"
            className="absolute left-3 z-10 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20 md:left-6"
          >
            <VscChevronLeft size={20} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next"
            className="absolute right-3 z-10 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20 md:right-6"
          >
            <VscChevronRight size={20} aria-hidden />
          </button>
        </>
      )}

      <AnimatePresence mode="wait" initial={false}>
        <motion.figure
          key={index}
          className="relative w-full max-w-5xl"
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        >
          <div className="overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl">
            {item.kind === 'video' ? (
              <video
                controls
                autoPlay
                muted
                loop
                playsInline
                poster={item.poster}
                className="aspect-[16/10] w-full"
              >
                {item.webm && <source src={item.webm} type="video/webm" />}
                <source src={item.mp4} type="video/mp4" />
              </video>
            ) : (
              <Image
                src={item.src}
                alt={item.alt}
                width={1280}
                height={800}
                sizes="(min-width: 1024px) 64rem, 100vw"
                className="aspect-[16/10] w-full object-cover"
              />
            )}
          </div>
          <figcaption className="mt-3 text-center text-sm text-white/70">{label}</figcaption>
        </motion.figure>
      </AnimatePresence>
    </motion.div>
  );
}
