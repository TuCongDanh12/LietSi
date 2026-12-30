import React from 'react';
import { MONOGRAPH_PAGE_BUDGET } from '../../content/monograph';

export const BookTableOfContents: React.FC = () => {
  const totalPages = MONOGRAPH_PAGE_BUDGET.reduce(
    (sum, item) => sum + item.targetPages,
    0
  );

  return (
    <section className="monograph-sheet monograph-page-break">
      <p className="meta-label text-[10px] text-[#8B2626] m-0">
        MỤC LỤC PHÂN CẤP &amp; PHÂN BỔ CHUYÊN KHẢO
      </p>
      <h2 className="font-display text-3xl mt-1 mb-6 border-b border-[#1A1918] pb-3">
        Mục lục Chuyên khảo
      </h2>

      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-[#1A1918]">
            <th className="py-2 text-left meta-label text-[10px]">PHẦN</th>
            <th className="py-2 text-left meta-label text-[10px]">NỘI DUNG TRỌNG TÂM</th>
            <th className="py-2 text-right meta-label text-[10px]">NGÂN SÁCH TRANG</th>
          </tr>
        </thead>
        <tbody>
          {MONOGRAPH_PAGE_BUDGET.map((item) => (
            <tr
              key={item.partId}
              className="border-b border-[rgba(26,25,24,0.16)] monograph-avoid-break"
            >
              <td className="py-3 meta-label text-xs text-[#8B2626] whitespace-nowrap pr-4">
                {item.partId}
              </td>
              <td className="py-3 font-display text-base">{item.label}</td>
              <td className="py-3 text-right font-mono-archival text-xs">
                {item.targetPages} trang
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-[#1A1918]">
            <td className="py-3 meta-label text-xs" colSpan={2}>
              TỔNG QUY MÔ CHUYÊN KHẢO A4
            </td>
            <td className="py-3 text-right font-mono-archival text-sm font-bold">
              {totalPages} trang
            </td>
          </tr>
        </tfoot>
      </table>
    </section>
  );
};
