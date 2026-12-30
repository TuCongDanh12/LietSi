import React from 'react';
import { CHAPTER_1_HEADER, CHAPTER_1_PROFILES } from '../../content/chapter1Profiles';
import {
  CHAPTER_2_HEADER,
  DATA_BEATS,
  DNA_STEPS,
  RESTORATION_PAIRS,
} from '../../content/chapter2Campaign';
import { CHAPTER_3_HEADER, DOCUMENTARY_PHOTOS } from '../../content/chapter3Memorial';
import { EPILOGUE_DATA } from '../../content/epilogue';
import { PROLOGUE_DATA } from '../../content/prologue';
import { ARCHIVAL_SOURCES, SITE_META } from '../../content/siteMeta';

/**
 * Cấu trúc DOM chỉ hiển thị khi in ấn / xuất PDF (@media print).
 */
export const PrintBookLayout: React.FC = () => {
  return (
    <div className="print-only-book font-prose">
      {/* Trang bìa khổ A4 */}
      <section className="print-cover">
        <div>
          <p className="print-caption uppercase tracking-widest m-0">
            {SITE_META.institution}
          </p>
          <p className="print-caption mt-2">
            {SITE_META.editionLabel}
          </p>
        </div>

        <div>
          <h1 className="font-display text-4xl font-normal m-0">
            {SITE_META.title}
          </h1>
          <p className="font-prose italic text-lg mt-4">
            {SITE_META.subtitle}
          </p>
        </div>

        <div className="flex items-end justify-between border-t border-[#1A1918] pt-4">
          <div>
            <p className="print-caption m-0">
              ẤN PHẨM KỶ NIỆM 80 NĂM NGÀY THƯƠNG BINH - LIỆT SĨ
            </p>
            <p className="print-caption mt-1 mb-0">
              {SITE_META.anniversaryRange}
            </p>
          </div>
          <div className="w-24 h-24 border border-[#1A1918] flex items-center justify-center text-center p-2">
            <span className="print-caption text-[7pt]">
              KHOẢNG TRỐNG MÃ QR TRUY CẬP BẢN WEB
            </span>
          </div>
        </div>
      </section>

      {/* Mục lục */}
      <section className="print-page-break">
        <h2 className="font-display text-2xl border-b border-[#1A1918] pb-2">
          MỤC LỤC ẤN PHẨM
        </h2>
        <ul className="space-y-2 mt-4 list-none pl-0">
          <li>Mở đầu — {PROLOGUE_DATA.title}</li>
          <li>Chương 01 — {CHAPTER_1_HEADER.title}</li>
          <li>Chương 02 — {CHAPTER_2_HEADER.title}</li>
          <li>Chương 03 — {CHAPTER_3_HEADER.title}</li>
          <li>Phần kết — {EPILOGUE_DATA.title} &amp; Danh mục nguồn tư liệu</li>
        </ul>

        <div className="print-rule" />
        <h3 className="font-display text-lg">MỞ ĐẦU</h3>
        {PROLOGUE_DATA.lines.map((line, i) => (
          <p key={i} className="my-2">
            {line}
          </p>
        ))}
      </section>

      {/* Chương 1 */}
      <section className="print-page-break">
        <p className="print-caption m-0">{CHAPTER_1_HEADER.code}</p>
        <h2 className="font-display text-2xl mt-1 mb-4">
          {CHAPTER_1_HEADER.title}
        </h2>
        {CHAPTER_1_PROFILES.map((profile) => (
          <div key={profile.id} className="mb-8 print-avoid-break">
            <h3 className="font-display text-xl border-b border-[#1A1918] pb-1">
              {profile.indexLabel}: {profile.fullName}
            </h3>
            <p className="print-caption mt-1">
              {profile.eraLabel} | {profile.lifespan} | {profile.unit} |{' '}
              {profile.locationName}
            </p>
            {profile.paragraphs.map((p) => (
              <p key={p.id} className="my-2.5">
                {p.isPullQuote ? `“${p.text}”` : p.text}
              </p>
            ))}
            {profile.artifacts.map((art) => (
              <div key={art.id} className="mt-2 pl-3 border-l border-[#1A1918]">
                <p className="print-caption m-0">
                  Hiện vật: {art.title} ({art.dateLabel}) — {art.caption}
                </p>
              </div>
            ))}
          </div>
        ))}
      </section>

      {/* Chương 2 */}
      <section className="print-page-break">
        <p className="print-caption m-0">{CHAPTER_2_HEADER.code}</p>
        <h2 className="font-display text-2xl mt-1 mb-4">
          {CHAPTER_2_HEADER.title}
        </h2>
        {DATA_BEATS.map((beat) => (
          <div key={beat.id} className="mb-4 print-avoid-break">
            <h3 className="font-display text-lg m-0">
              {beat.stepNumber}. {beat.headline}
            </h3>
            <p className="print-caption m-0">
              {beat.metricValue} — {beat.metricUnit}
            </p>
            <p className="mt-1 mb-0">{beat.narrative}</p>
          </div>
        ))}

        <div className="print-rule" />
        <h3 className="font-display text-lg">Quy trình 4 bước đối sánh ADN</h3>
        {DNA_STEPS.map((s) => (
          <p key={s.id} className="my-2">
            <strong>Bước {s.stepIndex} — {s.title}:</strong> {s.technicalSummary}{' '}
            <em>({s.humanNarrative})</em>
          </p>
        ))}

        <div className="print-rule" />
        <h3 className="font-display text-lg">Phục chế ảnh tư liệu</h3>
        {RESTORATION_PAIRS.map((r) => (
          <div key={r.id} className="my-3 print-avoid-break">
            <p className="m-0">
              <strong>{r.subjectName}</strong> ({r.eraLabel}): {r.damageSummary}
            </p>
            <p className="print-caption mt-1">{r.ethicsStatement}</p>
          </div>
        ))}
      </section>

      {/* Chương 3 & Phần kết */}
      <section className="print-page-break">
        <p className="print-caption m-0">{CHAPTER_3_HEADER.code}</p>
        <h2 className="font-display text-2xl mt-1 mb-4">
          {CHAPTER_3_HEADER.title}
        </h2>
        {DOCUMENTARY_PHOTOS.map((d, i) => (
          <p key={d.id} className="my-2">
            <strong>Ảnh 0{i + 1} ({d.dateLabel} — {d.location}):</strong> {d.caption}
          </p>
        ))}

        <div className="print-rule" />
        <h2 className="font-display text-2xl">{EPILOGUE_DATA.title}</h2>
        {EPILOGUE_DATA.paragraphs.map((p, i) => (
          <p key={i} className="my-2.5">
            {p}
          </p>
        ))}
        <p className="print-caption font-bold mt-4">{EPILOGUE_DATA.closingSeal}</p>

        <div className="print-rule" />
        <h3 className="font-display text-lg">Danh mục nguồn tư liệu</h3>
        <ul className="space-y-1.5 pl-4">
          {ARCHIVAL_SOURCES.map((s) => (
            <li key={s.id} className="print-caption">
              [{s.archiveCode}] {s.title} — {s.authorOrAgency} / {s.publisher} ({s.publishedDate})
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
