'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { useState } from 'react';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { skillCategories, skills, type SkillCategory } from '@/content/skills';
import { cn } from '@/lib/cn';

type Filter = 'All' | SkillCategory;
const filters: Filter[] = ['All', ...skillCategories];

const countFor = (filter: Filter) =>
  filter === 'All' ? skills.length : skills.filter((s) => s.category === filter).length;

export function Skills() {
  const [filter, setFilter] = useState<Filter>('All');
  const visible = filter === 'All' ? skills : skills.filter((s) => s.category === filter);

  return (
    <article className="mx-auto max-w-5xl px-6 py-14 md:px-12 md:py-20">
      <SectionHeading
        eyebrow="# skills.md"
        title="Skills"
        description="The languages, frameworks and tools I reach for, from the first commit to production."
      />

      <div
        role="toolbar"
        aria-label="Filter skills by category"
        className="mb-10 flex flex-wrap gap-1.5"
      >
        {filters.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={active}
              className={cn(
                'relative rounded-full px-3.5 py-1.5 text-sm transition-colors',
                active ? 'text-accent-fg' : 'text-muted hover:text-fg',
              )}
            >
              {active && (
                <motion.span
                  layoutId="skill-filter"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                />
              )}
              <span className="relative">
                {f}
                <span
                  className={cn(
                    'ml-1.5 font-mono text-[10px]',
                    active ? 'opacity-100' : 'opacity-50',
                  )}
                >
                  {countFor(f)}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((skill, i) => (
            <motion.li
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0, transition: { delay: i * 0.025 } }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-line bg-sidebar p-4 transition-colors hover:border-accent/50"
            >
              <span
                aria-hidden
                className="absolute -top-10 -right-10 size-24 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-line bg-editor transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110">
                {skill.icon ? (
                  <skill.icon
                    size={24}
                    aria-hidden
                    style={{ color: skill.color ?? 'var(--accent)' }}
                  />
                ) : skill.logo ? (
                  <Image
                    src={skill.logo}
                    alt=""
                    width={26}
                    height={26}
                    unoptimized
                    className={cn('size-[26px] object-contain', skill.mono && 'logo-mono')}
                  />
                ) : null}
              </span>
              <span className="min-w-0">
                <span className="block text-sm leading-snug font-medium text-fg-strong">
                  {skill.name}
                </span>
                <span className="block font-mono text-[11px] text-muted">{skill.category}</span>
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </article>
  );
}
