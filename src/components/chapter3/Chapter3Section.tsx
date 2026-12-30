import React, { useCallback, useState } from 'react';
import { assessWebGLCapabilities } from '../../engine/webglCapabilities';
import { scrollController } from '../../engine/scrollController';
import type { MemorialPlaque } from '../../types/content';
import { EditorialPhotoStrip } from './EditorialPhotoStrip';
import { Memorial3DCanvas } from './Memorial3DCanvas';
import { Memorial2DFallback } from './Memorial2DFallback';
import { PlaqueDetailModal } from './PlaqueDetailModal';
import { CandleTributePanel } from './CandleTributePanel';

export const Chapter3Section: React.FC = () => {
  const [capabilities] = useState(() => assessWebGLCapabilities());
  const [use3D, setUse3D] = useState<boolean>(capabilities.supported);
  const [selectedPlaque, setSelectedPlaque] = useState<MemorialPlaque | null>(
    null
  );
  const [extraCandles, setExtraCandles] = useState(0);
  const [holdProgress, setHoldProgress] = useState(0);

  const handleFpsFallback = useCallback(() => {
    setUse3D(false);
  }, []);

  const handleJumpToProfile = useCallback((profileId: string) => {
    const map: Record<string, string> = {
      'profile-1': 'chapter-1-profile-1',
      'ho-so-01': 'chapter-1-profile-1',
      'profile-2': 'chapter-1-profile-2',
      'ho-so-02': 'chapter-1-profile-2',
      'profile-3': 'chapter-1-profile-3',
      'ho-so-03': 'chapter-1-profile-3',
    };
    const anchor = map[profileId];
    if (anchor) {
      scrollController.scrollToSection(anchor);
    }
  }, []);

  return (
    <section id="chapter-3" data-ambient="ch3">
      {/* Phần 3.1: Phóng sự ảnh Đền ơn đáp nghĩa */}
      <EditorialPhotoStrip />

      {/* Phần 3.2: Không gian tưởng niệm Bức tường Ký ức */}
      <div
        id="chapter-3-memorial"
        data-section-code="CHƯƠNG 03 // PHẦN 3.2"
        data-theme="charcoal"
        data-theme-target="charcoal"
        className="bg-[var(--bg-charcoal)] text-[var(--ink-on-dark)] border-b border-[var(--rule-dark)]"
      >
        <div className="editorial-container pt-16 pb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="meta-label text-[var(--accent-brass)]">
              PHẦN 3.2 // KHÔNG GIAN TƯỞNG NIỆM
            </span>
            <h3 className="heading-chapter text-[var(--ink-on-dark)] mt-2 mb-0">
              Bức tường Ký ức
            </h3>
          </div>

          {/* Nút chuyển đổi 3D / 2D nhẹ */}
          <div className="flex items-center gap-2">
            {capabilities.supported && (
              <button
                type="button"
                onClick={() => setUse3D((v) => !v)}
                className="px-3 py-1.5 border border-[var(--rule-dark)] meta-label text-[11px] text-[#9E988E] hover:text-[#EAE6DF] hover:border-[var(--accent-brass)] transition-colors cursor-pointer"
              >
                {use3D ? 'Chuyển chế độ nhẹ 2D' : 'Bật không gian 3D'}
              </button>
            )}
          </div>
        </div>

        {use3D ? (
          <Memorial3DCanvas
            extraCandles={extraCandles}
            holdProgress={holdProgress}
            onSelectPlaque={setSelectedPlaque}
            onFpsFallback={handleFpsFallback}
          />
        ) : (
          <Memorial2DFallback
            extraCandles={extraCandles}
            holdProgress={holdProgress}
            onSelectPlaque={setSelectedPlaque}
          />
        )}

        <CandleTributePanel
          onCandleLit={() => setExtraCandles((c) => c + 1)}
          onHoldProgress={setHoldProgress}
        />
      </div>

      <PlaqueDetailModal
        plaque={selectedPlaque}
        onClose={() => setSelectedPlaque(null)}
        onJumpToProfile={handleJumpToProfile}
      />
    </section>
  );
};
