import React from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import type { MemorialPlaque } from '../../types/content';

interface PlaqueDetailModalProps {
  plaque: MemorialPlaque | null;
  onClose: () => void;
  onJumpToProfile: (profileId: string) => void;
}

export const PlaqueDetailModal: React.FC<PlaqueDetailModalProps> = ({
  plaque,
  onClose,
  onJumpToProfile,
}) => {
  if (!plaque) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Thông tin bia tưởng niệm: ${plaque.name}`}
        className="w-full max-w-lg bg-[#1D1C1A] text-[#EAE6DF] border border-[var(--accent-brass)] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--rule-dark)]">
          <div>
            <p className="meta-label text-[11px] text-[var(--accent-brass)] m-0">
              BIA TƯỞNG NIỆM // {plaque.unit}
            </p>
            <h4 className="font-display text-2xl text-[#EAE6DF] mt-1.5 mb-0">
              {plaque.name}
            </h4>
            <p className="meta-label text-[11px] text-[#9E988E] mt-1 mb-0">
              {plaque.years}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 border border-[var(--rule-dark)] hover:border-[var(--accent-brass)] cursor-pointer"
            aria-label="Đóng thông tin bia tưởng niệm"
          >
            <X size={16} strokeWidth={1.25} />
          </button>
        </div>

        <p className="font-prose text-base leading-relaxed text-[#EAE6DF] mt-5 mb-0">
          {plaque.shortTribute}
        </p>

        {plaque.linkedProfileId && (
          <div className="mt-6 pt-4 border-t border-[var(--rule-dark)]">
            <button
              type="button"
              onClick={() => {
                onJumpToProfile(plaque.linkedProfileId!);
                onClose();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--accent-brass)] ui-label text-xs uppercase tracking-wider text-[var(--accent-brass)] hover:bg-[var(--accent-brass)] hover:text-[#141413] transition-colors cursor-pointer"
            >
              <span>Đọc hồ sơ đầy đủ ở Chương 01</span>
              <ArrowUpRight size={14} strokeWidth={1.25} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
