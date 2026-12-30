import React from 'react';
import type { RestorationPair } from '../../types/content';

interface RestorationBookSpreadProps {
  pair: RestorationPair;
  indexNumber: number;
}

/**
 * Bắt buộc dàn 2 trang đối diện cho mỗi cặp ảnh phục chế:
 * Trang 1: Ảnh gốc + mô tả hư hại vật lý + nguồn ảnh.
 * Trang 2: Ảnh sau phục chế + nhật ký thao tác kỹ thuật + cam kết đạo đức.
 */
export const RestorationBookSpread: React.FC<RestorationBookSpreadProps> = ({
  pair,
  indexNumber,
}) => {
  return (
    <>
      {/* Trang 1: Ảnh gốc */}
      <section className="monograph-sheet monograph-page-break flex flex-col justify-between">
        <div>
          <p className="meta-label text-[10px] text-[#8B2626] m-0">
            PHÒNG TỐI SỐ // TƯ LIỆU 0{indexNumber} — BẢN GỐC ĐỐI CHỨNG
          </p>
          <h3 className="font-display text-2xl mt-2 mb-1">{pair.subjectName}</h3>
          <p className="meta-label text-[10px] text-[#4A4742] mt-0 mb-5">
            {pair.eraLabel}
          </p>

          {pair.beforeImageUrl && (
            <figure className="border border-[#1A1918] p-3 m-0 bg-[#F4F1EA] monograph-avoid-break">
              <div className="h-[115mm] flex items-center justify-center overflow-hidden">
                <img
                  src={pair.beforeImageUrl}
                  alt={`${pair.subjectName} — Ảnh gốc`}
                  loading="eager"
                  className="max-w-full max-h-full object-contain"
                  style={
                    pair.beforeImageUrl === pair.afterImageUrl
                      ? { filter: 'sepia(0.85) contrast(0.78)' }
                      : undefined
                  }
                />
              </div>
              <figcaption className="meta-label text-[8.5pt] text-[#4A4742] mt-2 pt-2 border-t border-[rgba(26,25,24,0.2)]">
                ẢNH GỐC TƯ LIỆU (TRƯỚC PHỤC CHẾ VẬT LÝ)
              </figcaption>
            </figure>
          )}
        </div>

        <div className="border-t border-[#1A1918] pt-3">
          <p className="meta-label text-[9px] text-[#8B2626] m-0">
            HIỆN TRẠNG HƯ HẠI VẬT LÝ
          </p>
          <p className="text-sm mt-1 mb-0">{pair.damageSummary}</p>
        </div>
      </section>

      {/* Trang 2: Ảnh sau phục chế */}
      <section className="monograph-sheet monograph-page-break flex flex-col justify-between">
        <div>
          <p className="meta-label text-[10px] text-[#8B2626] m-0">
            PHÒNG TỐI SỐ // TƯ LIỆU 0{indexNumber} — SAU PHỤC CHẾ VẬT LÝ
          </p>
          <h3 className="font-display text-2xl mt-2 mb-5">{pair.subjectName}</h3>

          {pair.afterImageUrl && (
            <figure className="border border-[#1A1918] p-3 m-0 bg-[#F4F1EA] monograph-avoid-break">
              <div className="h-[115mm] flex items-center justify-center overflow-hidden">
                <img
                  src={pair.afterImageUrl}
                  alt={`${pair.subjectName} — Sau phục chế`}
                  loading="eager"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <figcaption className="meta-label text-[8.5pt] text-[#4A4742] mt-2 pt-2 border-t border-[rgba(26,25,24,0.2)]">
                BẢN PHỤC CHẾ VẬT LÝ (ĐỐI CHIẾU SONG HÀNH VỚI BẢN GỐC)
              </figcaption>
            </figure>
          )}
        </div>

        <div className="space-y-3 border-t border-[#1A1918] pt-3">
          <div>
            <p className="meta-label text-[9px] text-[#4A4742] m-0 mb-1">
              NHẬT KÝ THAO TÁC KỸ THUẬT
            </p>
            <ul className="pl-4 m-0 space-y-0.5 text-xs list-disc">
              {pair.restorationLog.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>
          </div>
          <div className="p-2.5 border border-[#C59B5F] bg-[#FAF6EC]">
            <p className="meta-label text-[8.5pt] text-[#8B2626] m-0">
              CAM KẾT ĐẠO ĐỨC PHỤC CHẾ
            </p>
            <p className="text-xs mt-1 mb-0">{pair.ethicsStatement}</p>
          </div>
        </div>
      </section>
    </>
  );
};
