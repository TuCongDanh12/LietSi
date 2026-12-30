import React, { useState } from 'react';
import { Lightbulb, RotateCw, Plus, X } from 'lucide-react';
import type { ArtifactItem } from '../../types/content';
import { ArchivalPlate } from '../shared/ArchivalPlate';
import { InlineCitationBadge } from '../shared/InlineCitationBadge';
import { ArchivalSpotlight } from './ArchivalSpotlight';
import { ArtifactFlipCard } from './ArtifactFlipCard';

interface DocumentInspectorProps {
  artifact: ArtifactItem;
  archiveCode?: string;
}

export const DocumentInspector: React.FC<DocumentInspectorProps> = ({
  artifact,
  archiveCode = 'TL-LUU-TRU',
}) => {
  const [flipped, setFlipped] = useState(false);
  const [spotlightOn, setSpotlightOn] = useState(false);
  const [activeHotspotIdx, setActiveHotspotIdx] = useState<number | null>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      setFlipped((v) => !v);
    }
  };

  const frontContent = (
    <div className="relative p-4 bg-[var(--surface-bg)]">
      <ArchivalSpotlight
        active={spotlightOn}
        imageUrl={artifact.imageUrl}
        onExit={() => setSpotlightOn(false)}
      >
        <div className="relative">
          <ArchivalPlate
            imageUrl={artifact.imageUrl}
            title={artifact.title}
            archiveCode={archiveCode}
            aspectRatio={artifact.aspectRatio}
            variant="paper"
          />

          {/* Các điểm chú giải (Hotspots) */}
          {artifact.hotspots?.map((spot, idx) => {
            const isSelected = activeHotspotIdx === idx;
            return (
              <button
                key={spot.label}
                type="button"
                onClick={() => setActiveHotspotIdx(isSelected ? null : idx)}
                style={{
                  left: `${spot.xPercent}%`,
                  top: `${spot.yPercent}%`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center border transition-colors cursor-pointer z-30 ${
                  isSelected
                    ? 'bg-[var(--accent-vermilion)] text-white border-[var(--accent-vermilion)]'
                    : 'bg-[var(--bg-paper)] text-[var(--ink-primary)] border-[var(--ink-primary)] hover:border-[var(--accent-vermilion)]'
                }`}
                aria-label={`Chú giải: ${spot.label}`}
              >
                <Plus size={12} strokeWidth={1.5} />
              </button>
            );
          })}
        </div>
      </ArchivalSpotlight>

      {activeHotspotIdx !== null && artifact.hotspots?.[activeHotspotIdx] && (
        <div className="mt-3 p-3 border border-[var(--accent-vermilion)] bg-[var(--bg-paper-elevated)] flex items-start justify-between gap-3">
          <div>
            <p className="meta-label text-[11px] text-[var(--accent-vermilion)] m-0">
              CHÚ GIẢI HIỆN VẬT // {artifact.hotspots[activeHotspotIdx].label}
            </p>
            <p className="font-prose text-sm text-[var(--ink-primary)] mt-1 mb-0">
              {artifact.hotspots[activeHotspotIdx].detail}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveHotspotIdx(null)}
            className="p-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
            aria-label="Đóng chú giải"
          >
            <X size={14} strokeWidth={1.25} />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="border border-[var(--surface-rule)] bg-[var(--surface-elevated)] focus:outline-none"
    >
      {/* Thanh công cụ đầu khung soi */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--surface-rule)]">
        <button
          type="button"
          onClick={() => setFlipped((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 border ui-label text-xs cursor-pointer transition-colors ${
            flipped
              ? 'border-[var(--accent-vermilion)] bg-[var(--surface-bg)] text-[var(--surface-ink)]'
              : 'border-[var(--surface-rule)] text-[var(--surface-ink)] hover:border-[var(--accent-vermilion)]'
          }`}
        >
          <RotateCw size={13} strokeWidth={1.25} />
          <span>
            {flipped
              ? 'Lật mặt trước xem ảnh'
              : 'Lật mặt sau xem nguồn & ghi chú'}
          </span>
        </button>

        {!flipped && (
          <button
            type="button"
            onClick={() => setSpotlightOn((v) => !v)}
            aria-pressed={spotlightOn}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 border ui-label text-xs cursor-pointer transition-colors ${
              spotlightOn
                ? 'border-[var(--accent-brass)] bg-[var(--surface-bg)] text-[var(--surface-ink)]'
                : 'border-[var(--surface-rule)] text-[var(--surface-ink-secondary)] hover:text-[var(--surface-ink)]'
            }`}
          >
            <Lightbulb size={13} strokeWidth={1.25} />
            <span>{spotlightOn ? 'Tắt đèn soi' : 'Đèn soi tư liệu'}</span>
          </button>
        )}
      </div>

      {/* Thẻ 2 mặt */}
      <ArtifactFlipCard
        flipped={flipped}
        front={frontContent}
        artifact={artifact}
        archiveCode={archiveCode}
      />

      {/* Chân ảnh: Mã, tiêu đề, chú thích và trích dẫn */}
      <div className="px-4 py-3 border-t border-[var(--surface-rule)]">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="meta-label text-[11px] text-[var(--accent-vermilion)]">
            {artifact.type.toUpperCase()} // {artifact.dateLabel}
          </span>
          <span className="meta-label text-[10px] text-[var(--surface-ink-secondary)]">
            Phím F để lật
          </span>
        </div>
        <h4 className="font-display text-base text-[var(--surface-ink)] m-0">
          {artifact.title}
        </h4>
        <p className="font-ui text-xs text-[var(--surface-ink-secondary)] mt-1.5 mb-0 leading-relaxed">
          {artifact.caption}
          <InlineCitationBadge sourceId={artifact.sourceId} />
        </p>
      </div>
    </div>
  );
};
