import React from 'react';
import { Printer, ExternalLink } from 'lucide-react';
import { EPILOGUE_DATA } from '../../content/epilogue';
import { SITE_META } from '../../content/siteMeta';
import { ALL_ARCHIVAL_SOURCES } from '../../content/sourcesRegistry';
import { SectionMarker } from '../shared/SectionMarker';

export const EpilogueSection: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="epilogue"
      data-section-code={EPILOGUE_DATA.code}
      data-theme="paper"
      data-theme-target="paper"
      className="py-20 md:py-28 bg-[var(--bg-paper)] text-[var(--ink-primary)]"
    >
      <div className="editorial-container">
        <SectionMarker
          code={EPILOGUE_DATA.code}
          title={EPILOGUE_DATA.title}
          accent="vermilion"
        />

        {/* Đoạn kết văn học */}
        <div className="space-y-6 max-w-[var(--measure-prose)]">
          {EPILOGUE_DATA.paragraphs.map((p, idx) => (
            <p key={idx} className="prose-body text-[var(--ink-primary)] m-0">
              {p}
            </p>
          ))}
        </div>

        <div className="my-10 py-4 px-5 border border-[var(--accent-vermilion)] inline-block">
          <span className="meta-label text-xs text-[var(--accent-vermilion)]">
            {EPILOGUE_DATA.closingSeal}
          </span>
        </div>

        {/* Nút xuất bản in PDF & lối vào Sách chuyên khảo / Kho hồ sơ */}
        <div className="mb-16">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2.5 px-5 py-3 border border-[var(--ink-primary)] bg-[var(--bg-paper-elevated)] hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)] transition-colors ui-label text-xs uppercase tracking-wider cursor-pointer"
            >
              <Printer size={15} strokeWidth={1.25} />
              <span>{EPILOGUE_DATA.printButtonLabel}</span>
            </button>

            <a
              href="#/print-book"
              className="inline-flex items-center gap-2 px-4 py-3 border border-[var(--accent-vermilion)] text-[var(--accent-vermilion)] hover:bg-[var(--accent-vermilion)] hover:text-white transition-colors ui-label text-xs uppercase tracking-wider"
            >
              Bản sách chuyên khảo A4 (200 trang)
            </a>

            <a
              href="#/vault"
              className="inline-flex items-center gap-2 px-4 py-3 border border-[var(--rule-paper)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors ui-label text-xs uppercase tracking-wider"
            >
              Kho Hồ sơ Mở rộng
            </a>
          </div>
          <p className="font-ui text-xs text-[var(--ink-muted)] mt-2 mb-0">
            Tự động chuyển sang bố cục sách khổ A4 nền trắng chữ đen khi in hoặc lưu PDF.
          </p>
          <p className="font-ui text-xs text-[var(--ink-secondary)] mt-4 mb-0 max-w-2xl">
            <strong>Căn cứ triển khai:</strong> {SITE_META.planReference}. {SITE_META.disclaimer}
          </p>
        </div>

        {/* Bảng Danh mục nguồn tư liệu tham khảo */}
        <div className="pt-12 border-t border-[var(--rule-paper)]">
          <h3 className="heading-section text-[var(--ink-primary)] mb-6">
            Danh mục nguồn tư liệu tham khảo
          </h3>
          <div className="overflow-x-auto border border-[var(--rule-paper)]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)]">
                  <th className="p-3 meta-label text-[11px] text-[var(--ink-secondary)]">
                    MÃ HỒ SƠ
                  </th>
                  <th className="p-3 meta-label text-[11px] text-[var(--ink-secondary)]">
                    TÊN TƯ LIỆU / NGUỒN
                  </th>
                  <th className="p-3 meta-label text-[11px] text-[var(--ink-secondary)]">
                    ĐƠN VỊ LƯU TRỮ
                  </th>
                  <th className="p-3 meta-label text-[11px] text-[var(--ink-secondary)]">
                    ĐỐI CHIẾU XÁC THỰC
                  </th>
                </tr>
              </thead>
              <tbody>
                {ALL_ARCHIVAL_SOURCES.map((src) => (
                  <tr
                    key={src.id}
                    className="border-b last:border-b-0 border-[var(--rule-paper)] align-top"
                  >
                    <td className="p-3 meta-label text-xs text-[var(--accent-vermilion)] whitespace-nowrap">
                      {src.url ? (
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline underline-offset-2 hover:opacity-80"
                        >
                          <span>{src.archiveCode}</span>
                          <ExternalLink size={11} strokeWidth={1.25} />
                        </a>
                      ) : (
                        src.archiveCode
                      )}
                    </td>
                    <td className="p-3 font-prose text-sm text-[var(--ink-primary)]">
                      {src.title}
                      <div className="meta-label text-[10px] text-[var(--ink-muted)] mt-1">
                        {src.publishedDate}
                      </div>
                      {src.url && (
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block font-mono-archival text-[10px] text-[var(--accent-vermilion)] underline underline-offset-2 break-all mt-1"
                        >
                          {src.url}
                        </a>
                      )}
                    </td>
                    <td className="p-3 font-ui text-xs text-[var(--ink-secondary)]">
                      {src.authorOrAgency} ({src.publisher})
                    </td>
                    <td className="p-3 font-ui text-xs text-[var(--ink-secondary)]">
                      <span className="meta-label text-[10px] block mb-0.5 text-[var(--accent-vermilion)]">
                        {src.verificationStatus.toUpperCase()}
                      </span>
                      {src.verificationNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bảng Nhóm tác giả & Phân công chuyên môn */}
        <div className="pt-12 mt-12 border-t border-[var(--rule-paper)]">
          <h3 className="heading-section text-[var(--ink-primary)] mb-6">
            Nhóm tác giả & Phân công chuyên môn
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--rule-paper)]">
            {SITE_META.authors.map((member, idx) => (
              <div
                key={idx}
                className="p-4 border-r border-b border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)]"
              >
                <div className="meta-label text-[10px] text-[var(--accent-vermilion)]">
                  THÀNH VIÊN 0{idx + 1} // {member.role}
                </div>
                <div className="font-display text-base text-[var(--ink-primary)] mt-1.5">
                  {member.name}
                </div>
                <div className="font-ui text-xs text-[var(--ink-muted)] mt-1">
                  {member.unit}
                </div>
              </div>
            ))}
          </div>
        </div>

        <footer className="mt-16 pt-6 border-t border-[var(--rule-paper)] flex flex-wrap items-center justify-between gap-4">
          <span className="meta-label text-[11px] text-[var(--ink-muted)]">
            {SITE_META.editionLabel}
          </span>
          <span className="meta-label text-[11px] text-[var(--ink-muted)]">
            {SITE_META.anniversaryRange}
          </span>
        </footer>
      </div>
    </section>
  );
};
