'use client';

import { motion, useInView, useReducedMotion } from 'motion/react';
import { useId, useRef, useState } from 'react';

import { useShell } from '@/components/shell/ShellProvider';
import type { Diagram, DiagramNode, NodeKind } from '@/content/caseStudies';
import { cn } from '@/lib/cn';

const NODE_W = 182;
const NODE_H = 66;
const COL_W = 290;
const ROW_H = 150;
const PAD = 12;

const kindColor: Record<NodeKind, string> = {
  client: 'var(--syn-var)',
  edge: 'var(--accent)',
  service: 'var(--syn-fn)',
  store: 'var(--syn-type)',
  stream: 'var(--syn-keyword)',
  external: 'var(--syn-string)',
};

const kindLabel: Record<NodeKind, string> = {
  client: 'Client',
  edge: 'Edge',
  service: 'Service',
  store: 'Data store',
  stream: 'Queue / stream',
  external: 'External',
};

interface Box {
  x: number;
  y: number;
}

const boxOf = (node: DiagramNode): Box => ({
  x: PAD + node.col * COL_W,
  y: PAD + node.row * ROW_H,
});

function route(a: Box, b: Box) {
  const horizontal = a.x + NODE_W < b.x || b.x + NODE_W < a.x;
  if (horizontal) {
    const forward = a.x < b.x;
    const x1 = forward ? a.x + NODE_W : a.x;
    const x2 = forward ? b.x : b.x + NODE_W;
    const y1 = a.y + NODE_H / 2;
    const y2 = b.y + NODE_H / 2;
    const mx = (x1 + x2) / 2;
    return {
      d: `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`,
      mid: { x: mx, y: (y1 + y2) / 2 },
    };
  }
  const down = a.y < b.y;
  const x1 = a.x + NODE_W / 2;
  const x2 = b.x + NODE_W / 2;
  const y1 = down ? a.y + NODE_H : a.y;
  const y2 = down ? b.y : b.y + NODE_H;
  const my = (y1 + y2) / 2;
  return {
    d: `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`,
    mid: { x: (x1 + x2) / 2, y: my },
  };
}

interface ArchitectureDiagramProps {
  diagram: Diagram;
  alt: string;
  caption: string;
}

export function ArchitectureDiagram({ diagram, alt, caption }: ArchitectureDiagramProps) {
  const { editorRef } = useShell();
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { root: editorRef, once: true, amount: 0.15 });
  const reduce = useReducedMotion();
  const [focus, setFocus] = useState<string | null>(null);
  const markerId = useId().replace(/:/g, '');

  const cols = Math.max(...diagram.nodes.map((n) => n.col)) + 1;
  const rows = Math.max(...diagram.nodes.map((n) => n.row)) + 1;
  const width = PAD * 2 + (cols - 1) * COL_W + NODE_W;
  const height = PAD * 2 + (rows - 1) * ROW_H + NODE_H;

  const byId = new Map(diagram.nodes.map((n) => [n.id, n]));
  const edges = diagram.edges.flatMap((edge, i) => {
    const from = byId.get(edge.from);
    const to = byId.get(edge.to);
    if (!from || !to) return [];
    return [
      { ...edge, key: `${edge.from}-${edge.to}`, i, from, to, ...route(boxOf(from), boxOf(to)) },
    ];
  });

  const linked = (id: string) =>
    focus === null ||
    focus === id ||
    edges.some(
      (e) => (e.from.id === focus && e.to.id === id) || (e.to.id === focus && e.from.id === id),
    );
  const edgeLit = (from: string, to: string) => focus === null || focus === from || focus === to;

  const describe = (node: DiagramNode) => {
    const targets = edges.filter((e) => e.from.id === node.id).map((e) => e.to.label);
    const sources = edges.filter((e) => e.to.id === node.id).map((e) => e.from.label);
    return [
      `${node.label}: ${node.detail}`,
      targets.length > 0 && `connects to ${targets.join(', ')}`,
      sources.length > 0 && `receives from ${sources.join(', ')}`,
    ]
      .filter(Boolean)
      .join('; ');
  };

  const kinds = [...new Set(diagram.nodes.map((n) => n.kind))];
  const show = inView || reduce;

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-editor">
      <div className="flex items-center justify-between border-b border-line bg-sidebar px-4 py-2 font-mono text-[11px] text-muted">
        <span>architecture.svg</span>
        <span className="hidden md:inline">hover or tab to a node to trace it</span>
        <span className="md:hidden">swipe to explore →</span>
      </div>

      <div className="[scrollbar-width:thin] overflow-x-auto">
        <svg
          ref={ref}
          viewBox={`0 0 ${width} ${height}`}
          className="block h-auto w-full min-w-[720px] p-4 font-mono"
          role="group"
          aria-label={alt}
          onPointerLeave={() => setFocus(null)}
        >
          <defs>
            <marker
              id={`${markerId}-arrow`}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L8,4 L0,8 z" fill="var(--muted)" />
            </marker>
            <pattern id={`${markerId}-grid`} width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="var(--line)" />
            </pattern>
          </defs>

          <rect width={width} height={height} fill={`url(#${markerId}-grid)`} opacity="0.6" />

          {edges.map((edge) => {
            const lit = edgeLit(edge.from.id, edge.to.id);
            return (
              <g
                key={edge.key}
                aria-hidden
                className="transition-opacity duration-300"
                style={{ opacity: lit ? 1 : 0.12 }}
              >
                <motion.path
                  d={edge.d}
                  fill="none"
                  stroke={focus && lit ? kindColor[edge.from.kind] : 'var(--muted)'}
                  strokeOpacity={focus && lit ? 0.9 : 0.55}
                  strokeWidth={1.5}
                  strokeDasharray={edge.async ? '5 5' : undefined}
                  markerEnd={`url(#${markerId}-arrow)`}
                  className={cn(edge.async && show && !reduce && 'animate-dash')}
                  initial={
                    reduce ? false : edge.async ? { opacity: 0 } : { pathLength: 0, opacity: 0 }
                  }
                  animate={
                    show ? (edge.async ? { opacity: 1 } : { pathLength: 1, opacity: 1 }) : undefined
                  }
                  transition={{ duration: 0.7, delay: 0.5 + edge.i * 0.07, ease: 'easeInOut' }}
                />
                {!edge.async && show && !reduce && (
                  <circle r="3" fill={kindColor[edge.from.kind]} opacity="0.9">
                    <animateMotion
                      dur={`${2.4 + (edge.i % 3) * 0.5}s`}
                      begin={`${1.4 + edge.i * 0.25}s`}
                      repeatCount="indefinite"
                      path={edge.d}
                    />
                  </circle>
                )}
                {edge.label && (
                  <motion.g
                    initial={reduce ? false : { opacity: 0 }}
                    animate={show ? { opacity: 1 } : undefined}
                    transition={{ delay: 1 + edge.i * 0.07 }}
                  >
                    <rect
                      x={edge.mid.x - edge.label.length * 3.9 - 6}
                      y={edge.mid.y - 10}
                      width={edge.label.length * 7.8 + 12}
                      height={20}
                      rx={4}
                      fill="var(--editor)"
                      stroke="var(--line)"
                    />
                    <text
                      x={edge.mid.x}
                      y={edge.mid.y + 4}
                      textAnchor="middle"
                      fontSize="12.5"
                      fill="var(--muted)"
                    >
                      {edge.label}
                    </text>
                  </motion.g>
                )}
              </g>
            );
          })}

          {diagram.nodes.map((node, i) => {
            const { x, y } = boxOf(node);
            const color = kindColor[node.kind];
            const lit = linked(node.id);
            return (
              <motion.g
                key={node.id}
                tabIndex={0}
                role="img"
                aria-label={describe(node)}
                onPointerEnter={() => setFocus(node.id)}
                onFocus={() => setFocus(node.id)}
                onBlur={() => setFocus(null)}
                className="cursor-default outline-none [&:focus-visible>rect:first-child]:stroke-[2.5]"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={show ? { opacity: lit ? 1 : 0.3, y: 0 } : undefined}
                transition={{ duration: 0.45, delay: node.col * 0.12 + i * 0.02 }}
              >
                <rect
                  x={x}
                  y={y}
                  width={NODE_W}
                  height={NODE_H}
                  rx={10}
                  fill="var(--sidebar)"
                  stroke={color}
                  strokeOpacity={focus === node.id ? 1 : 0.55}
                  strokeWidth={focus === node.id ? 2 : 1.25}
                />
                <rect x={x} y={y + 14} width={3} height={NODE_H - 28} rx={1.5} fill={color} />
                <text x={x + 16} y={y + 29} fontSize="17" fontWeight="600" fill="var(--fg-strong)">
                  {node.label}
                </text>
                <text x={x + 16} y={y + 50} fontSize="13.5" fill="var(--muted)">
                  {node.detail}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>

      <figcaption className="space-y-3 border-t border-line px-4 py-3">
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[11px] text-muted">
          {kinds.map((kind) => (
            <li key={kind} className="flex items-center gap-1.5">
              <span className="size-2 rounded-sm" style={{ background: kindColor[kind] }} />
              {kindLabel[kind]}
            </li>
          ))}
          <li className="flex items-center gap-1.5">
            <svg width="22" height="6" aria-hidden>
              <line x1="0" y1="3" x2="22" y2="3" stroke="var(--muted)" strokeWidth="1.5" />
            </svg>
            Request
          </li>
          <li className="flex items-center gap-1.5">
            <svg width="22" height="6" aria-hidden>
              <line
                x1="0"
                y1="3"
                x2="22"
                y2="3"
                stroke="var(--muted)"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
            </svg>
            Async
          </li>
        </ul>
        <p className="text-sm leading-relaxed text-muted">{caption}</p>
      </figcaption>
    </figure>
  );
}
