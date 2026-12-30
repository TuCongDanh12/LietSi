import React from 'react';
import type { ParallelLetterDoc } from '../../types/monograph';

interface ParallelDocumentSpreadProps {
  doc: ParallelLetterDoc;
  hidePendingMarkers: boolean;
}

export const ParallelDocumentSpread: React.FC<ParallelDocumentSpreadProps> = ({
  doc,
  hidePendingMarkers,
}) => {
  if (hidePendingMarkers && doc.verificationStatus === 'pending') {
    return null;
  }

  return (
    <article className="monograph-sheet monograph-page-break">
      <div className="flex items-center justify-between border-b border-[#1A1918] pb-2 mb-4">
        <span className="meta-label text-[10px] text-[#8B2626]">
          {doc.code} // VĂN BẢN ĐỐI SONG
        </span>
        <span className="meta-label text-[10px] text-[#4A4742]">
          {doc.writtenDate} ·{' '}
          {doc.verificationStatus === 'verified'
            ? 'ĐÃ XÁC THỰC'
            : 'CHỜ BỔ SUNG'}
        </span>
      </div>

      <h3 className="font-display text-2xl mt-0 mb-1">{doc.title}</h3>
      <p className="meta-label text-[10px] text-[#4A4742] mt-0 mb-5">
        {doc.occasion}
      </p>

      {/* Lưới 2 cột 48% / 48% ngăn cách bởi đường kẻ dọc 1px */}
      <div className="grid grid-cols-[48%_48%] justify-between relative">
        <div className="pr-4 border-r border-[#1A1918]/30 space-y-3">
          <p className="meta-label text-[9px] text-[#8B2626] m-0">
            NGUYÊN VĂN LỊCH SỬ
          </p>
          {doc.originalParagraphs.map((p, i) => (
            <p key={i} className="italic text-sm leading-relaxed m-0">
              {p}
            </p>
          ))}
        </div>

        <div className="pl-4 space-y-3">
          <p className="meta-label text-[9px] text-[#4A4742] m-0">
            CHÚ GIẢI BỐI CẢNH &amp; BÌNH LUẬN
          </p>
          <p className="text-sm m-0">{doc.contextNote}</p>
          <div className="pt-2 border-t border-[rgba(26,25,24,0.16)] space-y-2">
            {doc.literaryCommentary.map((c, i) => (
              <p key={i} className="text-sm m-0">
                {c}
              </p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
