'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import Link from 'next/link';
import type { PointerEvent } from 'react';
import { VscArrowRight, VscCircleFilled, VscCloudDownload } from 'react-icons/vsc';

import { useShell } from '@/components/shell/ShellProvider';
import { DotField } from '@/components/ui/DotField';
import { Kbd } from '@/components/ui/Kbd';
import { SplitText } from '@/components/ui/SplitText';
import { TextRotator } from '@/components/ui/TextRotator';
import { TypedCode } from '@/components/ui/TypedCode';
import { profile, resume } from '@/content/profile';
import { projects } from '@/content/projects';
import { driveLinks } from '@/lib/drive';
import { highlight } from '@/lib/highlight';
import { useModKey } from '@/lib/useModKey';

const code = highlight(`
import type { Developer } from './types';

const sayan: Developer = {
  name: '${profile.name}',
  role: '${profile.role}',
  based: '${profile.location}',
  stack: ['TypeScript', 'Kafka', 'Redis'],
  wins: ['SIH 2025 Finalist', 'Code Relay 3.0'],
  coffee: Infinity,
};

// ship it 🚀
export default build(sayan);
`);

const resumeLinks = driveLinks(resume.driveUrl);

const ease = [0.22, 1, 0.36, 1] as const;

function TiltCard({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), { stiffness: 200, damping: 20 });

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.3, ease }}
      className="relative min-w-0"
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  const { openPalette } = useShell();
  const modKey = useModKey();

  return (
    <section className="@container relative isolate overflow-hidden">
      <DotField className="absolute inset-0 -z-10 size-full" />
      <motion.div
        aria-hidden
        className="absolute top-1/4 left-1/3 -z-10 size-[28rem] rounded-full bg-accent/20 blur-[120px]"
        animate={{ x: [0, 80, -40, 0], y: [0, -40, 30, 0], scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="mx-auto grid min-h-[calc(100dvh-7.5rem)] max-w-6xl items-center gap-14 px-6 py-14 md:px-12 @5xl:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] @5xl:gap-10 @5xl:py-10">
        <div>
          <motion.p
            className="mb-5 font-mono text-sm text-syn-comment"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            {'// hello world, I’m'}
          </motion.p>

          <h1 className="text-[clamp(3rem,13cqw,6.25rem)] leading-[0.95] font-semibold tracking-[-0.02em] text-fg-strong @5xl:text-[clamp(3rem,8.5cqw,6.25rem)]">
            <SplitText text={profile.firstName} className="block" delay={0.1} />{' '}
            <SplitText
              text={profile.lastName}
              delay={0.3}
              className="block bg-gradient-to-r from-accent via-syn-keyword to-accent-2 bg-clip-text text-transparent"
            />
          </h1>

          <motion.p
            className="mt-6 text-lg text-muted md:text-2xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75, ease }}
          >
            {profile.role}. I build{' '}
            <TextRotator words={profile.roles} className="block font-medium text-fg-strong" />
          </motion.p>

          <motion.ul
            className="mt-7 flex flex-wrap gap-2"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.9 } } }}
          >
            {profile.highlights.map((achievement) => (
              <motion.li
                key={achievement}
                variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                className="flex items-center gap-1.5 rounded-full border border-line bg-sidebar/70 px-3 py-1 text-xs text-fg backdrop-blur"
              >
                <VscCircleFilled className="size-2 text-accent-2" aria-hidden />
                {achievement}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            className="mt-7 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1, ease }}
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg shadow-lg shadow-accent/25 transition-transform hover:-translate-y-0.5"
            >
              Open projects.js
              <VscArrowRight
                className="transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
            {resumeLinks && (
              <a
                href={resumeLinks.download}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-accent/60 bg-accent/10 px-5 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent/20"
              >
                <VscCloudDownload aria-hidden /> Download resume
              </a>
            )}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:bg-hover"
            >
              contact.css
            </Link>
            <button
              type="button"
              onClick={() => openPalette('files')}
              className="ml-1 hidden items-center gap-2 text-xs text-muted transition-colors hover:text-fg md:inline-flex"
            >
              <Kbd>{modKey}K</Kbd> to jump anywhere
            </button>
          </motion.div>

          <motion.ul
            aria-label="Featured projects"
            className="mt-5 grid gap-3 @xl:grid-cols-2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2, ease }}
          >
            {projects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block h-full rounded-lg border border-line bg-sidebar/70 p-4 backdrop-blur transition-colors hover:border-accent/60"
                >
                  <span className="flex items-center justify-between gap-2 font-semibold text-fg-strong">
                    {project.name}
                    <VscArrowRight
                      className="text-accent transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted">
                    {project.brief}
                  </span>
                  {project.proof.map((line) => (
                    <span key={line} className="mt-1.5 block font-mono text-[11px] text-accent">
                      {line}
                    </span>
                  ))}
                </Link>
              </li>
            ))}
          </motion.ul>
        </div>

        <TiltCard>
          <div
            className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-accent/40 via-transparent to-accent-2/30 blur-sm"
            aria-hidden
          />
          <div className="overflow-hidden rounded-2xl border border-line bg-sidebar/90 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.55)] backdrop-blur-md">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="size-3 rounded-full bg-[#ff5f57]" />
              <span className="size-3 rounded-full bg-[#febc2e]" />
              <span className="size-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-muted">sayan.ts</span>
            </div>
            <TypedCode
              lines={code}
              label="Code sample: sayan.ts"
              className="overflow-x-auto px-3 py-5"
              startDelay={900}
            />
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
