import React from 'react';
import { ALL_ARCHIVAL_SOURCES } from '../../content/sourcesRegistry';

export const SourceIndexSpread: React.FC = () => {
  const sorted = [...ALL_ARCHIVAL_SOURCES].sort((a, b) =>
    a.archiveCode.localeCompare(b.archiveCode)
  );

  return (
    <section className="monograph-sheet monograph-page-break">
      <p className="meta-label text-[10px] text-[#8B2626] m-0">
        THƯ MỤC NGUỒN KIỂM CHỨNG TOÀN TẬP
      </p>
      <h3 className="font-display text-2xl mt-1 mb-5 border-b border-[#1A1918] pb-2">
        Bảng chỉ mục Nguồn tư liệu &amp; Trích dẫn
      </h3>

      <table className="w-full border-collapse text-xs">
        <thead>
          <tr className="border-b-2 border-[#1A1918]">
            <th className="py-2 pr-2 text-left meta-label text-[9px] w-24">MÃ NGUỒN</th>
            <th className="py-2 pr-2 text-left meta-label text-[9px]">
              TIÊU ĐỀ &amp; TÁC GIẢ / CƠ QUAN CÔNG BỐ
            </th>
            <th className="py-2 pr-2 text-left meta-label text-[9px] w-28">
              NGÀY ĐĂNG / TRUY CẬP
            </th>
            <th className="py-2 text-left meta-label text-[9px] w-36">
              TRẠNG THÁI &amp; GHI CHÚ
            </th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((s) => (
            <tr
              key={s.id}
              className="border-b border-[rgba(26,25,24,0.18)] align-top monograph-avoid-break"
            >
              <td className="py-2.5 pr-2 meta-label text-[9px] text-[#8B2626]">
                {s.archiveCode}
              </td>
              <td className="py-2.5 pr-2">
                <strong>{s.title}</strong>
                <div className="text-[10px] text-[#4A4742] mt-0.5">
                  {s.authorOrAgency} · {s.publisher}
                </div>
                {s.url && (
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-mono-archival text-[8pt] text-[#8B2626] underline break-all mt-0.5"
                  >
                    {s.url}
                  </a>
                )}
              </td>
              <td className="py-2.5 pr-2 meta-label text-[8.5pt] text-[#4A4742]">
                {s.publishedDate}
                {s.accessedDate && (
                  <div className="text-[8pt] mt-0.5">
                    Truy cập: {s.accessedDate}
                  </div>
                )}
              </td>
              <td className="py-2.5 text-[10px] text-[#4A4742]">
                <span className="meta-label text-[8pt] block text-[#8B2626]">
                  {s.verificationStatus.toUpperCase()}
                </span>
                {s.verificationNote}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};
