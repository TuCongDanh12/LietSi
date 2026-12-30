import React, { useState } from 'react';
import { X } from 'lucide-react';
import { CHAPTER_3_HEADER, DOCUMENTARY_PHOTOS } from '../../content/chapter3Memorial';
import type { DocumentaryPhoto } from '../../types/content';
import { ArchivalPlate } from '../shared/ArchivalPlate';
import { InlineCitationBadge } from '../shared/InlineCitationBadge';
import { SectionMarker } from '../shared/SectionMarker';

export const EditorialPhotoStrip: React.FC = () => {
  const [lightboxPhoto, setLightboxPhoto] = useState<DocumentaryPhoto | null>(
    null
  );

  return (
    <div
      id="chapter-3-documentary"
      data-section-code="CHƯƠNG 03 // PHẦN 3.1"
      data-theme="paper-elevated"
      data-theme-target="paper-elevated"
      className="py-20 md:py-28 bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)] border-b border-[var(--rule-paper)]"
    >
      <div className="editorial-container">
        <SectionMarker
          code={CHAPTER_3_HEADER.code}
          title={CHAPTER_3_HEADER.title}
          subtitle={CHAPTER_3_HEADER.subtitle}
          accent="vermilion"
        />

        {/* Đoạn chuyển từ ký ức tới đất nước đổi mới hôm nay */}
        <aside className="mb-12 border-l-2 border-[var(--accent-vermilion)] bg-[var(--bg-paper)] p-6 md:p-8">
          <p className="meta-label text-[10px] text-[var(--accent-vermilion)] m-0">
            MẠCH NGUỒN TRI ÂN // TỪ KÝ ỨC TỚI ĐẤT NƯỚC ĐỔI MỚI HÔM NAY
          </p>
          <h4 className="font-display text-xl md:text-2xl text-[var(--ink-primary)] mt-2 mb-3">
            Ánh sáng của hôm nay được thắp từ những trang ký ức không khuất
          </h4>
          <p className="prose-body text-sm md:text-base text-[var(--ink-secondary)] m-0 max-w-3xl">
            Tri ân thế hệ cha anh không chỉ là giữ nguyên vẹn những kỷ vật trong bảo tàng, mà là biến lòng biết ơn thành động lực xây dựng đất nước đổi mới, văn minh và bình yên hôm nay. Dưới ánh sáng Đại hội XIV và Nghị quyết 80-NĐ/TW về phát triển văn hóa Việt Nam, mỗi học viên Học viện Kỹ thuật và Công nghệ an ninh (T07) tiếp nối truyền thống bằng tri thức khoa học và trái tim nhân văn.
          </p>
        </aside>

        {/* Bố cục tạp chí bất đối xứng: nhịp 1 ảnh lớn + 2 ảnh nhỏ */}
        <div className="space-y-10">
          {DOCUMENTARY_PHOTOS.map((photo, idx) => {
            const isHero = idx % 3 === 0;
            return (
              <div
                key={photo.id}
                className={`grid grid-cols-1 ${
                  isHero ? 'lg:grid-cols-12' : 'lg:grid-cols-12'
                } gap-6 items-start pb-10 border-b border-[var(--rule-paper)] last:border-b-0 last:pb-0`}
              >
                <div className={isHero ? 'lg:col-span-8' : 'lg:col-span-6'}>
                  <button
                    type="button"
                    onClick={() => setLightboxPhoto(photo)}
                    className="w-full text-left group cursor-pointer block"
                    aria-label={`Xem phóng lớn ảnh: ${photo.caption}`}
                  >
                    <ArchivalPlate
                      imageUrl={photo.imageUrl}
                      title={photo.caption}
                      archiveCode={`PS-T07-0${idx + 1}`}
                      aspectRatio={isHero ? '16/9' : '4/3'}
                      variant="paper"
                      className="transition-opacity group-hover:opacity-90"
                    />
                  </button>
                </div>

                <div
                  className={`${
                    isHero ? 'lg:col-span-4' : 'lg:col-span-6'
                  } flex flex-col justify-between space-y-4`}
                >
                  <div>
                    <div className="meta-label text-[11px] text-[var(--accent-vermilion)]">
                      {photo.dateLabel} // {photo.location}
                    </div>
                    <p className="font-prose text-base leading-relaxed text-[var(--ink-primary)] mt-2 mb-0">
                      {photo.caption}
                      <InlineCitationBadge sourceId={photo.sourceId ?? 'src-cand-archive'} />
                    </p>
                  </div>

                  {photo.studentReflection && (
                    <blockquote className="p-4 border-l-2 border-[var(--accent-brass)] bg-[var(--bg-paper)] m-0">
                      <p className="font-prose italic text-sm leading-relaxed text-[var(--ink-primary)] m-0">
                        “{photo.studentReflection.quote}”
                      </p>
                      <footer className="meta-label text-[10px] text-[var(--ink-muted)] mt-2">
                        — {photo.studentReflection.authorRole}
                      </footer>
                    </blockquote>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox tối giản */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/82 flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="w-full max-w-4xl bg-[var(--bg-paper)] text-[var(--ink-primary)] border border-[var(--rule-paper)] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-[var(--rule-paper)]">
              <span className="meta-label text-[11px] text-[var(--accent-vermilion)]">
                {lightboxPhoto.dateLabel} // {lightboxPhoto.location}
              </span>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="p-1.5 border border-[var(--rule-paper)] cursor-pointer"
                aria-label="Đóng ảnh phóng lớn"
              >
                <X size={16} strokeWidth={1.25} />
              </button>
            </div>
            <ArchivalPlate
              imageUrl={lightboxPhoto.imageUrl}
              title={lightboxPhoto.caption}
              archiveCode="PHÓNG SỰ T07"
              aspectRatio="16/9"
              variant="paper"
            />
            <p className="font-prose text-base text-[var(--ink-primary)] mt-4 mb-0">
              {lightboxPhoto.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
