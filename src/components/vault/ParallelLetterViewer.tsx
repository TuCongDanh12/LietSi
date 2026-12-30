import React from 'react';
import type { ParallelLetterDoc } from '../../types/monograph';
import { EditorialText } from '../shared/EditorialText';
import { InlineCitationBadge } from '../shared/InlineCitationBadge';

interface ParallelLetterViewerProps {
  letters: ParallelLetterDoc[];
}

export const ParallelLetterViewer: React.FC<ParallelLetterViewerProps> = ({
  letters,
}) => {
  return (
    <div className="space-y-8">
      {letters.map((doc) => (
        <article
          key={doc.id}
          className="border border-[var(--rule-paper)] bg-[var(--bg-paper)]"
        >
          <div className="px-5 py-3 border-b border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)] flex flex-wrap items-center justify-between gap-2">
            <span className="meta-label text-[11px] text-[var(--accent-vermilion)]">
              {doc.code} // {doc.writtenDate}
            </span>
            <InlineCitationBadge sourceId={doc.sourceId} />
          </div>

          <div className="p-5 border-b border-[var(--rule-paper)]">
            <h4 className="font-display text-xl text-[var(--ink-primary)] m-0">
              {doc.title}
            </h4>
            <p className="font-ui text-xs text-[var(--ink-muted)] mt-1 mb-0">
              {doc.occasion}
            </p>
          </div>

          {/* 2 cột song song */}
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[var(--rule-paper)]">
            <div className="p-5 bg-[#FAF8F3] space-y-3">
              <div className="meta-label text-[10px] text-[var(--accent-vermilion)]">
                NGUYÊN VĂN TƯ LIỆU LỊCH SỬ
              </div>
              {doc.originalParagraphs.map((para, i) => (
                <p
                  key={i}
                  className="font-prose italic text-sm leading-relaxed text-[var(--ink-primary)] m-0"
                >
                  <EditorialText text={para} />
                </p>
              ))}
            </div>

            <div className="p-5 space-y-4">
              <div>
                <div className="meta-label text-[10px] text-[var(--ink-muted)] mb-1.5">
                  BỐI CẢNH LỊCH SỬ
                </div>
                <p className="font-prose text-sm leading-relaxed text-[var(--ink-secondary)] m-0">
                  {doc.contextNote}
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--rule-paper)] space-y-2">
                <div className="meta-label text-[10px] text-[var(--accent-brass)]">
                  BÌNH LUẬN DƯỚI GÓC NHÌN THẾ HỆ TRẺ
                </div>
                {doc.literaryCommentary.map((c, i) => (
                  <p
                    key={i}
                    className="font-prose text-sm leading-relaxed text-[var(--ink-primary)] m-0"
                  >
                    <EditorialText text={c} />
                  </p>
                ))}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};
