import React, { useState } from 'react';
import { MEMORIAL_PLAQUES } from '../../content/chapter3Memorial';
import type { MemorialPlaque } from '../../types/content';
import { ParticleTransitionBridge } from './ParticleTransitionBridge';

interface Memorial2DFallbackProps {
  extraCandles: number;
  holdProgress?: number;
  onSelectPlaque: (plaque: MemorialPlaque) => void;
}

export const Memorial2DFallback: React.FC<Memorial2DFallbackProps> = ({
  extraCandles,
  holdProgress = 0,
  onSelectPlaque,
}) => {
  const [offsetPercent, setOffsetPercent] = useState(0);

  const visibleCandles = Math.min(36, 16 + extraCandles);

  return (
    <div
      className="relative w-full min-h-[520px] py-12 px-4 bg-[#141413] overflow-hidden flex flex-col justify-between"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const norm = (e.clientX - rect.left) / rect.width - 0.5;
        setOffsetPercent(norm * -18);
      }}
    >
      <ParticleTransitionBridge />
      <div className="editorial-container">
        <p className="meta-label text-[10px] text-[#9E988E] mb-6">
          CHẾ ĐỘ HIỂN THỊ 2D PARALLAX TỐI ƯU · BẤM VÀO TẤM BIA ĐỂ ĐỌC TRÍCH YẾU
        </p>

        {/* Dãy bia tưởng niệm 2D */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${offsetPercent}px)` }}
        >
          {MEMORIAL_PLAQUES.map((plaque) => (
            <button
              key={plaque.id}
              type="button"
              onClick={() => onSelectPlaque(plaque)}
              className="group text-left p-4 min-h-[210px] border border-[rgba(197,155,95,0.45)] bg-[#1D1C1A] hover:border-[var(--accent-brass)] hover:bg-[#242320] transition-colors flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="meta-label text-[10px] text-[var(--accent-brass)]">
                  {plaque.unit}
                </div>
                <div className="font-display text-sm text-[#EAE6DF] mt-2 leading-snug">
                  {plaque.name}
                </div>
              </div>
              <div className="meta-label text-[10px] text-[#9E988E] pt-3 border-t border-[var(--rule-dark)]">
                {plaque.years}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Mặt nước phản chiếu & ánh nến 2D + sóng đồng tâm khi giữ 3s */}
      <div className="editorial-container mt-10 pt-6 border-t border-[rgba(197,155,95,0.25)] relative">
        {holdProgress > 0.01 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent-brass)]"
            style={{
              width: `${28 + holdProgress * 120}px`,
              height: `${28 + holdProgress * 120}px`,
              opacity: 1 - holdProgress * 0.65,
            }}
          />
        )}
        <div className="flex flex-wrap items-center justify-center gap-5 py-4">
          {Array.from({ length: visibleCandles }).map((_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="inline-block w-2 h-2 bg-[#C59B5F]"
              style={{
                boxShadow: '0 0 10px rgba(197, 155, 95, 0.75)',
                opacity: 0.7 + (i % 3) * 0.1,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
