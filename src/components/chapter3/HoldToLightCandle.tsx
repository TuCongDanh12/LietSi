import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Flame } from 'lucide-react';
import { audioManager } from '../../engine/audioManager';

type RitualState = 'IDLE' | 'HOLDING' | 'IGNITED';

interface HoldToLightCandleProps {
  onHoldProgress: (progress: number) => void;
  onIgnited: () => void;
}

export const HoldToLightCandle: React.FC<HoldToLightCandleProps> = ({
  onHoldProgress,
  onIgnited,
}) => {
  const [ritualState, setRitualState] = useState<RitualState>('IDLE');
  const [progress, setProgress] = useState<number>(0);
  const [earlyReleaseHint, setEarlyReleaseHint] = useState<boolean>(false);

  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const progressRef = useRef<number>(0);
  const holdingRef = useRef<boolean>(false);

  const durationMs =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 1200
      : 3000;

  const stopLoops = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  useEffect(() => {
    return () => stopLoops();
  }, [stopLoops]);

  const startHolding = useCallback(() => {
    if (holdingRef.current) return;
    stopLoops();
    holdingRef.current = true;
    setEarlyReleaseHint(false);
    setRitualState('HOLDING');

    const initialOffset = progressRef.current * durationMs;
    startTimeRef.current = performance.now() - initialOffset;

    const tick = (now: number) => {
      if (!holdingRef.current) return;
      const elapsed = now - startTimeRef.current;
      const next = Math.min(1, elapsed / durationMs);
      progressRef.current = next;
      setProgress(next);
      onHoldProgress(next);

      if (next >= 1) {
        holdingRef.current = false;
        setRitualState('IGNITED');
        audioManager.playFoley('candle');
        onIgnited();
        window.setTimeout(() => {
          progressRef.current = 0;
          setProgress(0);
          onHoldProgress(0);
          setRitualState('IDLE');
        }, 1600);
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [durationMs, onHoldProgress, onIgnited, stopLoops]);

  const releaseEarly = useCallback(() => {
    if (!holdingRef.current) return;
    holdingRef.current = false;
    stopLoops();

    const startVal = progressRef.current;
    if (startVal < 1 && startVal > 0.03) {
      setEarlyReleaseHint(true);
    }
    setRitualState('IDLE');

    const decayStart = performance.now();
    const decayDuration = 350;

    const decay = (now: number) => {
      const t = Math.min(1, (now - decayStart) / decayDuration);
      const next = startVal * (1 - t);
      progressRef.current = next;
      setProgress(next);
      onHoldProgress(next);

      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(decay);
      } else {
        progressRef.current = 0;
        setProgress(0);
        onHoldProgress(0);
      }
    };

    rafRef.current = window.requestAnimationFrame(decay);
  }, [onHoldProgress, stopLoops]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if ((e.code === 'Space' || e.key === 'Enter') && !e.repeat) {
      e.preventDefault();
      startHolding();
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.code === 'Space' || e.key === 'Enter') {
      e.preventDefault();
      releaseEarly();
    }
  };

  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);
  const secondsDisplay = (progress * (durationMs / 1000)).toFixed(1);
  const totalSecondsDisplay = (durationMs / 1000).toFixed(1);

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        type="button"
        onPointerDown={startHolding}
        onPointerUp={releaseEarly}
        onPointerLeave={releaseEarly}
        onPointerCancel={releaseEarly}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        aria-label="Nhấn giữ 3 giây để thắp nến mặc niệm"
        className={`relative inline-flex items-center gap-3 px-4 py-2.5 border transition-colors ui-label text-xs uppercase tracking-wider select-none touch-none cursor-pointer ${
          ritualState === 'IGNITED'
            ? 'border-[var(--accent-brass)] bg-[var(--accent-brass)] text-[#141413]'
            : ritualState === 'HOLDING'
              ? 'border-[var(--accent-brass)] bg-[#1D1C1A] text-[#EAE6DF]'
              : 'border-[var(--accent-brass)] bg-[#1D1C1A] text-[var(--accent-brass)] hover:bg-[var(--accent-brass)]/10'
        }`}
      >
        {/* Vòng tròn SVG nét mảnh 1.5px */}
        <span className="relative inline-flex items-center justify-center w-9 h-9 shrink-0">
          <svg
            viewBox="0 0 38 38"
            className="w-9 h-9 -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="19"
              cy="19"
              r={radius}
              fill="none"
              stroke="rgba(197, 155, 95, 0.25)"
              strokeWidth="1.5"
            />
            <circle
              cx="19"
              cy="19"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>
          <Flame
            size={14}
            strokeWidth={1.25}
            className="absolute"
          />
        </span>

        <span className="text-left">
          {ritualState === 'IGNITED' ? (
            <span>ĐÃ THẮP SÁNG MỘT NGỌN NẾN TRI ÂN</span>
          ) : ritualState === 'HOLDING' ? (
            <span className="font-mono-archival">
              ĐANG MẶC NIỆM... {secondsDisplay}S / {totalSecondsDisplay}S
            </span>
          ) : (
            <span>NHẤN GIỮ 3 GIÂY ĐỂ THẮP NẾN MẶC NIỆM</span>
          )}
        </span>
      </button>

      <div className="meta-label text-[10px] text-[#9E988E]">
        {earlyReleaseHint ? (
          <span className="text-[var(--accent-brass)]">
            Hãy giữ trọn 3 giây cho một khoảnh khắc mặc niệm
          </span>
        ) : (
          <span>Hoặc nhấn giữ phím Space để thực hiện nghi thức</span>
        )}
      </div>
    </div>
  );
};
