'use client';

import { useEffect, useRef } from 'react';

const SPACING = 28;
const RADIUS = 1.1;
const INFLUENCE = 150;
const PUSH = 14;

export function DotField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const colors = { dot: '', accent: '' };
    const readColors = () => {
      const style = getComputedStyle(document.documentElement);
      colors.dot = style.getPropertyValue('--dot').trim() || 'rgba(255,255,255,0.07)';
      colors.accent = style.getPropertyValue('--accent').trim() || '#82aaff';
    };
    readColors();

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
    };
    const onPointerLeave = () => {
      pointer.tx = -9999;
      pointer.ty = -9999;
    };

    let frame = 0;
    let running = false;
    const draw = (time: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.15;
      pointer.y += (pointer.ty - pointer.y) * 0.15;
      ctx.clearRect(0, 0, width, height);

      for (let x = SPACING / 2; x < width; x += SPACING) {
        for (let y = SPACING / 2; y < height; y += SPACING) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const t = Math.max(0, 1 - dist / INFLUENCE);
          const ease = t * t * (3 - 2 * t);
          const wave = reduceMotion ? 0 : Math.sin(time / 1400 + x * 0.012 + y * 0.018) * 0.6;
          const px = x + (dist > 0 ? (dx / dist) * ease * PUSH : 0);
          const py = y + (dist > 0 ? (dy / dist) * ease * PUSH : 0) + wave;

          ctx.beginPath();
          ctx.arc(px, py, RADIUS + ease * 1.4, 0, Math.PI * 2);
          if (ease > 0.02) {
            ctx.globalAlpha = 0.15 + ease * 0.75;
            ctx.fillStyle = colors.accent;
          } else {
            ctx.globalAlpha = 1;
            ctx.fillStyle = colors.dot;
          }
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (running) frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      frame = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    let visible = true;
    const intersection = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible && !document.hidden) start();
      else stop();
    });
    intersection.observe(canvas);
    const onVisibility = () => (document.hidden || !visible ? stop() : start());

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!running) draw(0);
    });
    resizeObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      readColors();
      if (!running) draw(0);
    });
    themeObserver.observe(document.documentElement, { attributeFilter: ['data-theme'] });

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);
    draw(0);
    start();

    return () => {
      stop();
      intersection.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
