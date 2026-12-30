import React, { useEffect, useRef } from 'react';

interface Ember {
  x: number;
  y: number;
  vy: number;
  r: number;
  alpha: number;
}

/**
 * Cầu nối hạt sáng ở phần đỉnh không gian tưởng niệm Chương 3:
 * các đốm sáng vàng đồng rơi chậm từ cạnh trên xuống mặt nước tĩnh và mờ dần.
 * Tự động dừng requestAnimationFrame khi nằm ngoài viewport.
 */
export const ParticleTransitionBridge: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const embers: Ember[] = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 37) % 100) / 100,
      y: ((i * 19) % 100) / 100,
      vy: 0.0012 + (i % 5) * 0.00035,
      r: i % 4 === 0 ? 2.0 : 1.25,
      alpha: 0.25 + (i % 4) * 0.14,
    }));

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let isVisible = true;
    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const render = () => {
      if (isVisible) {
        ctx.clearRect(0, 0, width, height);
        for (const e of embers) {
          e.y += e.vy;
          if (e.y > 1) {
            e.y = 0;
          }
          const fade = Math.max(0, 1 - e.y * 1.05);
          ctx.fillStyle = `rgba(197, 155, 95, ${e.alpha * fade})`;
          ctx.fillRect(e.x * width, e.y * height, e.r, e.r);
        }
      }
      rafId = window.requestAnimationFrame(render);
    };
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 right-0 h-44 w-full z-10"
    />
  );
};
