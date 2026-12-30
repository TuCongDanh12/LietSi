import React from 'react';
import { CHAPTER_1_HEADER, CHAPTER_1_PROFILES } from '../../content/chapter1Profiles';
import {
  CHAPTER_2_HEADER,
  DATA_BEATS,
  DNA_SECTION_META,
  DNA_STEPS,
  RESTORATION_META,
  RESTORATION_PAIRS,
} from '../../content/chapter2Campaign';
import {
  CHAPTER_3_HEADER,
  DOCUMENTARY_PHOTOS,
  MEMORIAL_PLAQUES,
  SEED_TRIBUTES,
} from '../../content/chapter3Memorial';
import { EPILOGUE_DATA } from '../../content/epilogue';
import { PROLOGUE_DATA } from '../../content/prologue';
import { ARCHIVAL_SOURCES, SITE_META } from '../../content/siteMeta';

/**
 * Cấu trúc DOM chỉ hiển thị khi in ấn / xuất PDF (@media print).
 * Bao gồm đầy đủ hình ảnh tư liệu, bản chép lại, thư Chủ tịch Hồ Chí Minh,
 * cặp ảnh phục chế, phóng sự ảnh, bia tưởng niệm và danh mục nguồn.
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
          <p className="print-caption mt-2 m-0">{SITE_META.editionLabel}</p>
          <p className="print-caption mt-1 m-0">{SITE_META.planReference}</p>
        </div>

        <div>
          <h1 className="font-display text-4xl font-normal m-0">
            {SITE_META.title}
          </h1>
          <p className="font-prose italic text-lg mt-3 mb-0">
            {SITE_META.subtitle}
          </p>
          <p className="font-prose text-sm mt-4 mb-0 text-[#4A4742]">
            {SITE_META.occasion}
          </p>
        </div>

        <div className="flex items-end justify-between border-t border-[#1A1918] pt-4 gap-4">
          <div>
            <p className="print-caption m-0">
              ẤN PHẨM KỶ NIỆM 80 NĂM NGÀY THƯƠNG BINH - LIỆT SĨ
            </p>
            <p className="print-caption mt-1 mb-0">
              {SITE_META.anniversaryRange}
            </p>
            <p className="print-caption mt-2 mb-0">
              Nhóm tác giả:{' '}
              {SITE_META.authors.map((a) => `${a.name} (${a.role})`).join(' · ')}
            </p>
          </div>
          <div className="w-24 h-24 shrink-0 border border-[#1A1918] flex items-center justify-center text-center p-2">
            <span className="print-caption text-[7pt]">
              KHOẢNG TRỐNG MÃ QR TRUY CẬP BẢN WEB
            </span>
          </div>
        </div>
      </section>

      {/* Mục lục & Mở đầu */}
      <section className="print-page-break">
        <h2 className="font-display text-2xl border-b border-[#1A1918] pb-2">
          MỤC LỤC ẤN PHẨM
        </h2>
        <ul className="space-y-2 mt-4 list-none pl-0">
          <li>Mở đầu — {PROLOGUE_DATA.title}</li>
          <li>Chương 01 — {CHAPTER_1_HEADER.title} (03 Hồ sơ lịch sử &amp; 06 Hiện vật)</li>
          <li>Chương 02 — {CHAPTER_2_HEADER.title} (Dữ liệu, Quy trình ADN &amp; Phục chế ảnh)</li>
          <li>Chương 03 — {CHAPTER_3_HEADER.title} (Phóng sự ảnh &amp; Bức tường Ký ức)</li>
          <li>Phần kết — {EPILOGUE_DATA.title} &amp; Thư mục nguồn trích dẫn</li>
        </ul>

        <div className="print-rule" />
        <p className="print-caption m-0">{PROLOGUE_DATA.code}</p>
        <h3 className="font-display text-lg mt-1 mb-3">MỞ ĐẦU</h3>
        {PROLOGUE_DATA.lines.map((line, i) => (
          <p key={i} className="my-2">
            {line}
          </p>
        ))}
      </section>

      {/* Chương 1 — Đầy đủ 03 hồ sơ + ảnh hiện vật + bản chép lại + Thư 17/7/1947 */}
      <section className="print-page-break">
        <p className="print-caption m-0">{CHAPTER_1_HEADER.code}</p>
        <h2 className="font-display text-2xl mt-1 mb-2">
          {CHAPTER_1_HEADER.title}
        </h2>
        <p className="italic text-sm mt-0 mb-6">{CHAPTER_1_HEADER.subtitle}</p>

        {CHAPTER_1_PROFILES.map((profile) => (
          <div key={profile.id} className="mb-10">
            <div className="print-avoid-break">
              <h3 className="font-display text-xl border-b border-[#1A1918] pb-1 mb-1">
                {profile.indexLabel}: {profile.fullName}
              </h3>
              <p className="print-caption m-0">
                {profile.eraLabel} | {profile.lifespan} | {profile.unit}
              </p>
              <p className="print-caption mt-0.5 mb-3">
                Địa danh: {profile.locationName} ({profile.coordinatesLabel})
              </p>
              <p className="italic pl-3 border-l-2 border-[#1A1918] my-3">
                {profile.leadExcerpt}
              </p>
            </div>

            {profile.paragraphs.map((p) => (
              <p key={p.id} className="my-2.5">
                {p.isPullQuote ? `“${p.text}”` : p.text}
              </p>
            ))}

            {profile.witnessClip && (
              <div className="my-4 p-3 border border-[#1A1918] print-avoid-break">
                <p className="print-caption font-bold m-0">
                  KHUNG TƯ LIỆU LỊCH SỬ // {profile.witnessClip.durationLabel}
                </p>
                <p className="my-2 italic">{profile.witnessClip.transcript}</p>
                <p className="print-caption m-0">
                  Nguồn bối cảnh: {profile.witnessClip.recordedContext}
                </p>
              </div>
            )}

            {/* Ảnh & bản chép lại hiện vật */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              {profile.artifacts.map((art) => (
                <div
                  key={art.id}
                  className="border border-[#1A1918] p-2.5 print-avoid-break"
                >
                  {art.imageUrl && (
                    <div className="print-img-frame mb-2">
                      <img
                        src={art.imageUrl}
                        alt={art.title}
                        loading="eager"
                        className="print-img"
                      />
                    </div>
                  )}
                  <p className="print-caption font-bold m-0">
                    {art.title} ({art.dateLabel})
                  </p>
                  <p className="print-caption mt-1 mb-0">{art.caption}</p>
                  {art.transcript && (
                    <p className="print-caption mt-1.5 pt-1.5 border-t border-[#1A1918]/30 whitespace-pre-line mb-0">
                      {art.transcript}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Chương 2 — Dữ liệu, Quy trình ADN & Cặp ảnh phục chế */}
      <section className="print-page-break">
        <p className="print-caption m-0">{CHAPTER_2_HEADER.code}</p>
        <h2 className="font-display text-2xl mt-1 mb-2">
          {CHAPTER_2_HEADER.title}
        </h2>
        <p className="italic text-sm mt-0 mb-5">{CHAPTER_2_HEADER.subtitle}</p>

        {DATA_BEATS.map((beat) => (
          <div key={beat.id} className="mb-4 print-avoid-break">
            <h3 className="font-display text-lg m-0">
              {beat.stepNumber}. {beat.headline}
            </h3>
            <p className="print-caption font-bold m-0">
              {beat.metricValue} — {beat.metricUnit}
            </p>
            <p className="mt-1 mb-0">{beat.narrative}</p>
          </div>
        ))}

        <div className="print-rule" />
        <p className="print-caption m-0">{DNA_SECTION_META.eyebrow}</p>
        <h3 className="font-display text-lg mt-1 mb-2">
          {DNA_SECTION_META.title}
        </h3>
        <p className="italic pl-3 border-l-2 border-[#1A1918] my-2">
          “{DNA_SECTION_META.bridgeQuote}”
        </p>
        {DNA_STEPS.map((s) => (
          <p key={s.id} className="my-2">
            <strong>
              Bước {s.stepIndex} — {s.title}:
            </strong>{' '}
            {s.technicalSummary} <em>({s.humanNarrative})</em>
          </p>
        ))}

        <div className="print-rule" />
        <p className="print-caption m-0">{RESTORATION_META.eyebrow}</p>
        <h3 className="font-display text-lg mt-1 mb-2">
          {RESTORATION_META.title}
        </h3>
        <p className="text-sm mt-0 mb-4">{RESTORATION_META.intro}</p>

        {RESTORATION_PAIRS.map((r) => (
          <div
            key={r.id}
            className="mb-5 p-3 border border-[#1A1918] print-avoid-break"
          >
            <p className="m-0">
              <strong>{r.subjectName}</strong> ({r.eraLabel}): {r.damageSummary}
            </p>
            <div className="grid grid-cols-2 gap-3 my-2.5">
              {r.beforeImageUrl && (
                <div>
                  <p className="print-caption m-0 mb-1">ẢNH GỐC / MÔ PHỎNG HƯ HẠI</p>
                  <div className="print-img-frame">
                    <img
                      src={r.beforeImageUrl}
                      alt={`${r.subjectName} trước phục chế`}
                      loading="eager"
                      className="print-img"
                      style={
                        r.beforeImageUrl === r.afterImageUrl
                          ? { filter: 'sepia(0.85) contrast(0.78)' }
                          : undefined
                      }
                    />
                  </div>
                </div>
              )}
              {r.afterImageUrl && (
                <div>
                  <p className="print-caption m-0 mb-1">SAU PHỤC CHẾ VẬT LÝ</p>
                  <div className="print-img-frame">
                    <img
                      src={r.afterImageUrl}
                      alt={`${r.subjectName} sau phục chế`}
                      loading="eager"
                      className="print-img"
                    />
                  </div>
                </div>
              )}
            </div>
            <ul className="print-caption pl-4 my-1.5 list-disc">
              {r.restorationLog.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>
            <p className="print-caption italic mt-1 mb-0">{r.ethicsStatement}</p>
          </div>
        ))}
      </section>

      {/* Chương 3 — Phóng sự ảnh, Bia tưởng niệm & Lưu bút */}
      <section className="print-page-break">
        <p className="print-caption m-0">{CHAPTER_3_HEADER.code}</p>
        <h2 className="font-display text-2xl mt-1 mb-2">
          {CHAPTER_3_HEADER.title}
        </h2>
        <p className="italic text-sm mt-0 mb-5">{CHAPTER_3_HEADER.subtitle}</p>

        <div className="grid grid-cols-2 gap-4">
          {DOCUMENTARY_PHOTOS.map((d, i) => (
            <div
              key={d.id}
              className="border border-[#1A1918] p-2.5 print-avoid-break"
            >
              {d.imageUrl && (
                <div className="print-img-frame mb-2">
                  <img
                    src={d.imageUrl}
                    alt={d.caption}
                    loading="eager"
                    className="print-img"
                  />
                </div>
              )}
              <p className="print-caption font-bold m-0">
                Ảnh 0{i + 1} · {d.dateLabel} — {d.location}
              </p>
              <p className="print-caption mt-1 mb-0">{d.caption}</p>
              {d.studentReflection && (
                <p className="print-caption italic mt-1.5 pt-1.5 border-t border-[#1A1918]/30 mb-0">
                  “{d.studentReflection.quote}” — {d.studentReflection.authorRole}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="print-rule" />
        <h3 className="font-display text-lg mb-2">
          Bức tường Ký ức (07 Tấm bia Tưởng niệm)
        </h3>
        <div className="space-y-1.5">
          {MEMORIAL_PLAQUES.map((plaque) => (
            <p key={plaque.id} className="print-caption m-0">
              <strong>
                {plaque.name} ({plaque.years})
              </strong>{' '}
              — {plaque.unit}: {plaque.shortTribute}
            </p>
          ))}
        </div>

        <div className="print-rule" />
        <h3 className="font-display text-lg mb-2">Lưu bút Tri ân tiêu biểu</h3>
        <div className="space-y-2">
          {SEED_TRIBUTES.map((t) => (
            <p key={t.id} className="print-caption m-0">
              “{t.message}” — <strong>{t.authorName}</strong> ({t.unitOrLocality})
            </p>
          ))}
        </div>
      </section>

      {/* Phần kết & Thư mục nguồn trích dẫn */}
      <section className="print-page-break">
        <p className="print-caption m-0">{EPILOGUE_DATA.code}</p>
        <h2 className="font-display text-2xl mt-1 mb-3">{EPILOGUE_DATA.title}</h2>
        {EPILOGUE_DATA.paragraphs.map((p, i) => (
          <p key={i} className="my-2.5">
            {p}
          </p>
        ))}
        <p className="print-caption font-bold mt-4">{EPILOGUE_DATA.closingSeal}</p>
        <p className="print-caption italic mt-2">{SITE_META.disclaimer}</p>

        <div className="print-rule" />
        <h3 className="font-display text-lg mb-2">
          Danh mục nguồn tư liệu &amp; Đối chiếu xác thực
        </h3>
        <ul className="space-y-1.5 pl-4">
          {ARCHIVAL_SOURCES.map((s) => (
            <li key={s.id} className="print-caption">
              <strong>[{s.archiveCode}]</strong> {s.title} — {s.authorOrAgency} /{' '}
              {s.publisher} ({s.publishedDate})
              {s.url ? ` — ${s.url}` : ''}
            </li>
          ))}
        </ul>

        <div className="print-rule" />
        <h3 className="font-display text-lg mb-2">Nhóm tác giả thực hiện</h3>
        <ul className="space-y-1 pl-4">
          {SITE_META.authors.map((a, idx) => (
            <li key={idx} className="print-caption">
              <strong>{a.name}</strong> — {a.role} ({a.unit})
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
