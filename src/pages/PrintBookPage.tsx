import React, { useState } from 'react';
import { MONOGRAPH_DATA } from '../content/monograph';
import { ALL_ARCHIVAL_SOURCES } from '../content/sourcesRegistry';
import '../styles/monograph-print.css';
import { PrintPreviewToolbar } from '../components/monograph/PrintPreviewToolbar';
import { BookCoverSpread } from '../components/monograph/BookCoverSpread';
import { BookTableOfContents } from '../components/monograph/BookTableOfContents';
import { PartDividerPage } from '../components/monograph/PartDividerPage';
import { ParallelDocumentSpread } from '../components/monograph/ParallelDocumentSpread';
import { ProfileDossierSpread } from '../components/monograph/ProfileDossierSpread';
import { RestorationBookSpread } from '../components/monograph/RestorationBookSpread';
import { FactCheckBookTable } from '../components/monograph/FactCheckBookTable';
import { SourceIndexSpread } from '../components/monograph/SourceIndexSpread';
import { PoemPageSpread } from '../components/monograph/PoemPageSpread';
import { LiteraryStorySpread } from '../components/monograph/LiteraryStorySpread';

export const PrintBookPage: React.FC = () => {
  const [hidePendingMarkers, setHidePendingMarkers] = useState(false);

  const verifiedCount = ALL_ARCHIVAL_SOURCES.filter(
    (s) => s.verificationStatus === 'verified'
  ).length;
  const pendingCount = ALL_ARCHIVAL_SOURCES.filter(
    (s) => s.verificationStatus === 'pending'
  ).length;

  return (
    <div className="min-h-screen bg-[#E5E1D8]">
      <PrintPreviewToolbar
        totalParts={6}
        verifiedCount={verifiedCount}
        totalSources={ALL_ARCHIVAL_SOURCES.length}
        pendingCount={pendingCount}
        hidePendingMarkers={hidePendingMarkers}
        onToggleHidePending={() => setHidePendingMarkers((v) => !v)}
      />

      <main className="monograph-screen-desk monograph-book-body">
        {/* Mở đầu: Bìa chính, Phụ bìa QR & Mục lục */}
        <BookCoverSpread />
        <BookTableOfContents />

        {/* Lời nói đầu */}
        <section className="monograph-sheet monograph-page-break">
          <p className="meta-label text-[10px] text-[#8B2626] m-0">
            MỞ ĐẦU CHUYÊN KHẢO
          </p>
          <h2 className="font-display text-3xl mt-1 mb-5 border-b border-[#1A1918] pb-2">
            {MONOGRAPH_DATA.frontMatter.forewordTitle}
          </h2>
          <div className="space-y-4">
            {MONOGRAPH_DATA.frontMatter.forewordParagraphs.map((p, i) => (
              <p key={i} className="m-0">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-8 pt-4 border-t border-[rgba(26,25,24,0.2)] space-y-2">
            <p className="meta-label text-[9px] text-[#4A4742] m-0">
              KHÚC DẠO ĐẦU VĂN HỌC
            </p>
            {MONOGRAPH_DATA.frontMatter.prologueLines.map((l, i) => (
              <p key={i} className="italic m-0">
                {l}
              </p>
            ))}
          </div>
        </section>

        {/* PHẦN I */}
        <PartDividerPage
          code={MONOGRAPH_DATA.part1.meta.code}
          title={MONOGRAPH_DATA.part1.meta.title}
          subtitle={MONOGRAPH_DATA.part1.meta.subtitle}
          targetPages={MONOGRAPH_DATA.part1.meta.targetPages}
        />
        {MONOGRAPH_DATA.part1.letters.map((doc) => (
          <ParallelDocumentSpread
            key={doc.id}
            doc={doc}
            hidePendingMarkers={hidePendingMarkers}
          />
        ))}
        {MONOGRAPH_DATA.part1.essays.map((essay) => (
          <LiteraryStorySpread
            key={essay.id}
            item={essay}
            className="monograph-sheet monograph-page-break"
          />
        ))}

        {/* PHẦN II */}
        <PartDividerPage
          code={MONOGRAPH_DATA.part2.meta.code}
          title={MONOGRAPH_DATA.part2.meta.title}
          subtitle={MONOGRAPH_DATA.part2.meta.subtitle}
          targetPages={MONOGRAPH_DATA.part2.meta.targetPages}
        />
        {MONOGRAPH_DATA.part2.profiles.map((profile) => (
          <ProfileDossierSpread
            key={profile.id}
            profile={profile}
            hidePendingMarkers={hidePendingMarkers}
          />
        ))}
        {MONOGRAPH_DATA.part2.poems.map((poem) => (
          <PoemPageSpread
            key={poem.id}
            poem={poem}
            className="monograph-sheet monograph-page-break"
          />
        ))}

        {/* PHẦN III */}
        <PartDividerPage
          code={MONOGRAPH_DATA.part3.meta.code}
          title={MONOGRAPH_DATA.part3.meta.title}
          subtitle={MONOGRAPH_DATA.part3.meta.subtitle}
          targetPages={MONOGRAPH_DATA.part3.meta.targetPages}
        />
        <LiteraryStorySpread
          item={MONOGRAPH_DATA.part3.shortStory}
          className="monograph-sheet monograph-page-break"
        />
        <section className="monograph-sheet monograph-page-break">
          <p className="meta-label text-[10px] text-[#8B2626] m-0">
            TOÀN CẢNH CHIẾN DỊCH 500 NGÀY ĐÊM &amp; CÔNG NGHỆ ADN
          </p>
          <h3 className="font-display text-2xl mt-1 mb-4 border-b border-[#1A1918] pb-2">
            Khi thuật toán mang nhịp đập ký ức
          </h3>
          {MONOGRAPH_DATA.part3.dataBeats.map((b) => (
            <div key={b.id} className="mb-4 monograph-avoid-break">
              <p className="m-0">
                <strong>
                  {b.stepNumber}. {b.headline}
                </strong>{' '}
                ({b.metricValue} — {b.metricUnit})
              </p>
              <p className="text-sm mt-1 mb-0">{b.narrative}</p>
            </div>
          ))}
          <div className="mt-6 pt-4 border-t border-[#1A1918] space-y-3">
            {MONOGRAPH_DATA.part3.ngsDeepDiveParagraphs.map((p, i) => (
              <p key={i} className="m-0">
                {p}
              </p>
            ))}
          </div>
        </section>
        {MONOGRAPH_DATA.part3.restorationPairs.map((pair, idx) => (
          <RestorationBookSpread
            key={pair.id}
            pair={pair}
            indexNumber={idx + 1}
          />
        ))}

        {/* PHẦN IV */}
        <PartDividerPage
          code={MONOGRAPH_DATA.part4.meta.code}
          title={MONOGRAPH_DATA.part4.meta.title}
          subtitle={MONOGRAPH_DATA.part4.meta.subtitle}
          targetPages={MONOGRAPH_DATA.part4.meta.targetPages}
        />
        <section className="monograph-sheet monograph-page-break">
          <p className="meta-label text-[10px] text-[#8B2626] m-0">
            ĐẤT NƯỚC ĐỔI MỚI &amp; MẠCH NGUỒN TRI ÂN
          </p>
          <h3 className="font-display text-2xl mt-1 mb-4 border-b border-[#1A1918] pb-2">
            Từ ký ức tới đất nước đổi mới hôm nay
          </h3>
          <div className="space-y-4">
            {MONOGRAPH_DATA.part4.nationRenewalItems.map((item) => (
              <div
                key={item.id}
                className="p-3 border border-[#1A1918] monograph-avoid-break"
              >
                <p className="meta-label text-[9px] text-[#8B2626] m-0">
                  {item.location}
                </p>
                <h4 className="font-display text-base mt-1 mb-1">{item.title}</h4>
                <p className="text-sm mt-1 mb-0">{item.narrative}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="monograph-sheet monograph-page-break">
          <p className="meta-label text-[10px] text-[#8B2626] m-0">
            PHÓNG SỰ ẢNH ĐỀN ƠN ĐÁP NGHĨA &amp; TẢN VĂN HỌC VIÊN T07
          </p>
          <h3 className="font-display text-2xl mt-1 mb-4 border-b border-[#1A1918] pb-2">
            Những bàn tay tiếp nối
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {MONOGRAPH_DATA.part4.documentaryPhotos.map((d, i) => (
              <figure
                key={d.id}
                className="border border-[#1A1918] p-2.5 m-0 monograph-avoid-break"
              >
                {d.imageUrl && (
                  <div className="h-40 bg-[#F4F1EA] flex items-center justify-center overflow-hidden mb-2">
                    <img
                      src={d.imageUrl}
                      alt={d.caption}
                      loading="eager"
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                )}
                <figcaption className="meta-label text-[8pt] text-[#4A4742]">
                  <strong>Ảnh 0{i + 1}</strong> · {d.dateLabel} — {d.location}:{' '}
                  {d.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-[#1A1918] space-y-4">
            {MONOGRAPH_DATA.part4.studentEssays.map((e) => (
              <div key={e.id} className="monograph-avoid-break">
                <h4 className="font-display text-base m-0">{e.title}</h4>
                <p className="meta-label text-[8pt] text-[#4A4742] mt-0.5 mb-2">
                  {e.authorLabel} ({e.writtenDate})
                </p>
                {e.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm my-1.5">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* PHẦN V */}
        <PartDividerPage
          code={MONOGRAPH_DATA.part5.meta.code}
          title={MONOGRAPH_DATA.part5.meta.title}
          subtitle={MONOGRAPH_DATA.part5.meta.subtitle}
          targetPages={MONOGRAPH_DATA.part5.meta.targetPages}
        />
        {MONOGRAPH_DATA.part5.culturalEssays.map((essay) => (
          <LiteraryStorySpread
            key={essay.id}
            item={essay}
            className="monograph-sheet monograph-page-break"
          />
        ))}
        <section className="monograph-sheet monograph-page-break">
          <p className="meta-label text-[10px] text-[#8B2626] m-0">
            NHẬN DIỆN THỦ ĐOẠN XUYÊN TẠC &amp; PHÒNG TUYẾN VĂN HÓA
          </p>
          <h3 className="font-display text-2xl mt-1 mb-4 border-b border-[#1A1918] pb-2">
            04 Nhóm thủ đoạn xuyên tạc lịch sử
          </h3>
          <div className="space-y-4">
            {MONOGRAPH_DATA.part5.tactics.map((t) => (
              <div
                key={t.id}
                className="p-3 border border-[#1A1918] monograph-avoid-break"
              >
                <p className="meta-label text-[9px] text-[#8B2626] m-0">
                  {t.code}
                </p>
                <h4 className="font-display text-base mt-1 mb-1">{t.name}</h4>
                <p className="text-sm m-0">{t.mechanism}</p>
                <p className="text-xs text-[#4A4742] mt-1.5 mb-0">
                  <strong>Giải pháp:</strong> {t.counterMeasure}
                </p>
              </div>
            ))}
          </div>
        </section>
        <FactCheckBookTable
          cases={MONOGRAPH_DATA.part5.factChecks}
          hidePendingMarkers={hidePendingMarkers}
        />

        {/* PHẦN VI */}
        <PartDividerPage
          code={MONOGRAPH_DATA.part6.meta.code}
          title={MONOGRAPH_DATA.part6.meta.title}
          subtitle={MONOGRAPH_DATA.part6.meta.subtitle}
          targetPages={MONOGRAPH_DATA.part6.meta.targetPages}
        />
        <section className="monograph-sheet monograph-page-break">
          <p className="meta-label text-[10px] text-[#8B2626] m-0">
            KIẾN TRÚC CHUYỂN ĐỔI SỐ &amp; PHƯƠNG ÁN CHUYỂN GIAO
          </p>
          <h3 className="font-display text-2xl mt-1 mb-4 border-b border-[#1A1918] pb-2">
            Hồ sơ Kỹ thuật Học viện T07
          </h3>
          <div className="space-y-4">
            <div>
              <p className="meta-label text-[9px] text-[#8B2626] m-0 mb-1">
                1. TỔNG QUAN KIẾN TRÚC 3 TẦNG
              </p>
              <ul className="pl-5 m-0 space-y-1 text-sm">
                {MONOGRAPH_DATA.part6.transferSpec.architectureOverview.map(
                  (line, i) => (
                    <li key={i}>{line}</li>
                  )
                )}
              </ul>
            </div>
            <div>
              <p className="meta-label text-[9px] text-[#8B2626] m-0 mb-1">
                2. ĐÓNG GÓI OFFLINE USB &amp; PHỔ BIẾN VÙNG SÂU VÙNG XA
              </p>
              <ul className="pl-5 m-0 space-y-1 text-sm">
                {MONOGRAPH_DATA.part6.transferSpec.offlineUsbGuide.map(
                  (line, i) => (
                    <li key={i}>{line}</li>
                  )
                )}
                {MONOGRAPH_DATA.part6.transferSpec.remoteOutreachPlan.map(
                  (line, i) => (
                    <li key={`r-${i}`}>{line}</li>
                  )
                )}
              </ul>
            </div>
            <div>
              <p className="meta-label text-[9px] text-[#8B2626] m-0 mb-1">
                3. KỊCH BẢN VIDEO PROMO 6 PHÂN CẢNH (150 GIÂY)
              </p>
              <ol className="pl-5 m-0 space-y-1 text-sm">
                {MONOGRAPH_DATA.part6.promoVideoScenes.map((scene) => (
                  <li key={scene.sceneIndex}>
                    <strong>
                      Phân cảnh {scene.sceneIndex} ({scene.timecode}):
                    </strong>{' '}
                    {scene.voiceoverText}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <SourceIndexSpread />
      </main>
    </div>
  );
};

export default PrintBookPage;
