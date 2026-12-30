import React, { useEffect, useRef, useState } from 'react';
import { DATA_BEATS } from '../../content/chapter2Campaign';
import type { DataBeat } from '../../types/content';
import { EditorialText } from '../shared/EditorialText';
import { InlineCitationBadge } from '../shared/InlineCitationBadge';

interface Particle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  r: number;
  alpha: number;
  isIdentified: boolean;
  seedX: number;
  seedY: number;
}

const PARTICLE_COUNT = 1200;

  function computeTargets(
  particles: Particle[],
  formation: DataBeat['particleFormation'] | 'descending-embers',
  width: number,
  height: number
) {
  const cx = width * 0.58;
  const cy = height * 0.5;
  const cols = 40;
  const rows = Math.ceil(particles.length / cols);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]!;
    if (formation === 'scattered') {
      p.tx = p.seedX * width;
      p.ty = p.seedY * height;
      p.isIdentified = i % 3 === 0;
    } else if (formation === 'unidentified-gap') {
      const isLeftIdentified = i < particles.length * 0.38;
      p.isIdentified = isLeftIdentified;
      if (isLeftIdentified) {
        p.tx = width * (0.35 + (p.seedX - 0.5) * 0.25);
        p.ty = height * (0.5 + (p.seedY - 0.5) * 0.52);
      } else {
        p.tx = width * (0.74 + (p.seedX - 0.5) * 0.34);
        p.ty = height * (0.5 + (p.seedY - 0.5) * 0.62);
      }
    } else if (formation === 'converging-grid') {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const gridW = Math.min(width * 0.56, 680);
      const gridH = Math.min(height * 0.56, 420);
      p.tx = cx - gridW / 2 + (col / (cols - 1)) * gridW;
      p.ty = cy - gridH / 2 + (row / Math.max(1, rows - 1)) * gridH;
      p.isIdentified = i % 2 === 0;
    } else if (formation === 'reunited-constellation') {
      // reunited-constellation: ghép cặp theo cụm vòng tròn đối xứng
      const pairIndex = Math.floor(i / 2);
      const isFirst = i % 2 === 0;
      const angle = (pairIndex / (particles.length / 2)) * Math.PI * 2;
      const ringRadius = Math.min(width, height) * (0.14 + (pairIndex % 7) * 0.038);
      const offset = isFirst ? -10 : 10;
      p.tx = cx + Math.cos(angle) * ringRadius + offset;
      p.ty = cy + Math.sin(angle) * ringRadius;
      p.isIdentified = true;
    } else {
      // descending-embers: rơi chậm xuống đáy khung hình nối sang Chương 3
      p.tx = p.seedX * width;
      p.ty = height + 30 + (i % 15) * 8;
      p.isIdentified = true;
    }
  }
}

export const StarfieldDataCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [activeBeatIndex, setActiveBeatIndex] = useState(0);
  const formationRef = useRef<DataBeat['particleFormation'] | 'descending-embers'>('scattered');

  useEffect(() => {
    if (activeBeatIndex >= DATA_BEATS.length) {
      formationRef.current = 'descending-embers';
      return;
    }
    const beat = DATA_BEATS[activeBeatIndex];
    if (beat) {
      formationRef.current = beat.particleFormation;
    }
  }, [activeBeatIndex]);

  // Theo dõi khối DataBeat đang hiển thị
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-beat-index]');
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-beat-index'));
            if (Number.isFinite(idx)) {
              setActiveBeatIndex(idx);
            }
          }
        }
      },
      { threshold: 0.55 }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  // Vòng lặp Canvas 2D 60fps
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      // Tạo seed xác định nhẹ để phân bố tự nhiên
      const sx = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
      const sy = ((Math.sin(i * 78.233) * 43758.5453) % 1 + 1) % 1;
      return {
        x: sx * width,
        y: sy * height,
        tx: sx * width,
        ty: sy * height,
        r: i % 11 === 0 ? 2.0 : 1.25,
        alpha: 0.35 + (i % 5) * 0.12,
        isIdentified: i % 3 === 0,
        seedX: sx,
        seedY: sy,
      };
    });

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      computeTargets(particles, formationRef.current, width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    let isVisible = true;
    const visibilityObs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    if (rootRef.current) visibilityObs.observe(rootRef.current);

    let lastFormation = formationRef.current;
    let rafId = 0;

    const render = () => {
      if (isVisible) {
        if (lastFormation !== formationRef.current) {
          lastFormation = formationRef.current;
          computeTargets(particles, lastFormation, width, height);
        }

        ctx.clearRect(0, 0, width, height);
        const lerpSpeed = reducedMotion
          ? 1
          : lastFormation === 'descending-embers'
            ? 0.018
            : 0.065;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]!;
          p.x += (p.tx - p.x) * lerpSpeed;
          p.y += (p.ty - p.y) * lerpSpeed;

          const emberFade =
            lastFormation === 'descending-embers'
              ? Math.max(0, 1 - p.y / height)
              : 1;

          ctx.fillStyle = p.isIdentified
            ? `rgba(197, 155, 95, ${p.alpha * emberFade})`
            : `rgba(158, 152, 142, ${p.alpha * 0.52 * emberFade})`;
          ctx.fillRect(p.x, p.y, p.r, p.r);
        }

        // Ở hình thái reunited-constellation, vẽ đường nối mảnh giữa các cặp điểm sáng
        if (lastFormation === 'reunited-constellation') {
          ctx.strokeStyle = 'rgba(197, 155, 95, 0.28)';
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          for (let i = 0; i < particles.length - 1; i += 4) {
            const a = particles[i]!;
            const b = particles[i + 1]!;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
          ctx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      visibilityObs.disconnect();
    };
  }, []);

  return (
    <div id="chapter-2-data" ref={rootRef} className="relative" data-section-code="CHƯƠNG 02 // NHỊP 2.1">
      {/* Canvas dính toàn màn hình */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* 4 khối văn bản cuộn bên trên Canvas */}
      <div className="relative z-10 -mt-[100svh] pb-24">
        <div className="editorial-container">
          {DATA_BEATS.map((beat, idx) => (
            <div
              key={beat.id}
              data-beat-index={idx}
              className="min-h-[85svh] flex items-center"
            >
              <div className="max-w-lg p-6 md:p-8 border border-[var(--rule-dark)] bg-[#141413]/88 backdrop-blur-xs">
                <span className="meta-label text-[var(--accent-brass)]">
                  NHỊP {beat.stepNumber} // DỮ LIỆU ĐỊNH DANH
                </span>
                <h3 className="heading-section text-[var(--ink-on-dark)] mt-2 mb-3">
                  {beat.headline}
                </h3>
                <div className="py-3 px-4 my-4 border-l-2 border-[var(--accent-brass)] bg-[#1D1C1A]">
                  <div className="font-mono-archival text-base md:text-lg text-[var(--accent-brass)]">
                    <EditorialText text={beat.metricValue} />
                  </div>
                  <div className="meta-label text-[11px] text-[var(--ink-on-dark-muted)] mt-1">
                    {beat.metricUnit}
                  </div>
                </div>
                <p className="prose-body text-sm md:text-base text-[var(--ink-on-dark)] m-0">
                  {beat.narrative}
                  <InlineCitationBadge sourceId={beat.sourceId} />
                </p>
              </div>
            </div>
          ))}
          <div
            data-beat-index={DATA_BEATS.length}
            onMouseEnter={() => {
              formationRef.current = 'descending-embers';
            }}
            className="h-24"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
};
