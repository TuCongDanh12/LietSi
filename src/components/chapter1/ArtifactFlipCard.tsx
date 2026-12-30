import React from 'react';
import { ALL_ARCHIVAL_SOURCES } from '../../content/sourcesRegistry';
import type { ArtifactItem } from '../../types/content';
import { InlineCitationBadge } from '../shared/InlineCitationBadge';

interface ArtifactFlipCardProps {
  flipped: boolean;
  front: React.ReactNode;
  artifact: ArtifactItem;
  archiveCode: string;
}

/**
 * Thẻ hiện vật 3D có 2 mặt (CSS 3D preserve-3d, 650ms cubic-bezier).
 */
export const ArtifactFlipCard: React.FC<ArtifactFlipCardProps> = ({
  flipped,
  front,
  artifact,
  archiveCode,
}) => {
  const source = ALL_ARCHIVAL_SOURCES.find((s) => s.id === artifact.sourceId);

  return (
    <div style={{ perspective: '1200px' }}>
      <div
        style={{
          transformStyle: 'preserve-3d',
          transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          position: 'relative',
        }}
      >
        {/* Mặt trước */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className={flipped ? 'pointer-events-none' : ''}
        >
          {front}
        </div>

        {/* Mặt sau: nền giấy kẻ ô mờ như mặt sau ảnh lưu trữ cũ */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            backgroundImage:
              'linear-gradient(to right, rgba(26,25,24,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(26,25,24,0.05) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
          className="absolute inset-0 overflow-y-auto bg-[var(--bg-paper)] p-5 border border-[var(--rule-paper)] flex flex-col justify-between"
        >
          <div>
            {/* Dấu mộc lưu trữ đơn sắc */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--rule-paper)]">
              <span className="px-2 py-0.5 border border-[var(--accent-vermilion)] meta-label text-[10px] text-[var(--accent-vermilion)]">
                MÃ HỒ SƠ: {archiveCode}
              </span>
              <span className="meta-label text-[10px] text-[var(--ink-muted)]">
                {artifact.dateLabel}
              </span>
            </div>

            {/* Bản chép lại nguyên văn */}
            <div className="mt-4">
              <p className="meta-label text-[10px] text-[var(--ink-secondary)] mb-2">
                BẢN CHÉP LẠI &amp; GHI CHÚ LƯU TRỮ
              </p>
              <div className="font-prose text-sm leading-relaxed text-[var(--ink-primary)] whitespace-pre-wrap">
                {artifact.transcript ?? artifact.caption}
              </div>
            </div>
          </div>

          {/* Khối trích dẫn nguồn gốc bắt buộc */}
          {source && (
            <div className="mt-5 pt-3 border-t border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)] p-3">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="meta-label text-[10px] text-[var(--accent-vermilion)]">
                  TRÍCH DẪN NGUỒN GỐC
                </span>
                <InlineCitationBadge sourceId={source.id} />
              </div>
              <p className="font-ui text-xs font-medium text-[var(--ink-primary)] m-0">
                {source.title}
              </p>
              <p className="font-ui text-[11px] text-[var(--ink-secondary)] mt-1 mb-0">
                {source.authorOrAgency} · {source.publisher} ({source.publishedDate})
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
