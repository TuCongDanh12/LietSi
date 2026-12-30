import React from 'react';
import type { FactCheckCase } from '../../types/monograph';

interface FactCheckBookTableProps {
  cases: FactCheckCase[];
  hidePendingMarkers: boolean;
}

export const FactCheckBookTable: React.FC<FactCheckBookTableProps> = ({
  cases,
  hidePendingMarkers,
}) => {
  const visible = hidePendingMarkers
    ? cases.filter((c) => c.verificationStatus !== 'pending')
    : cases;

  return (
    <section className="monograph-sheet monograph-page-break">
      <p className="meta-label text-[10px] text-[#8B2626] m-0">
        BỘ HỒ SƠ ĐỐI CHỨNG FACT-CHECK
      </p>
      <h3 className="font-display text-2xl mt-1 mb-5 border-b border-[#1A1918] pb-2">
        Đối chiếu Luận điệu sai trái &amp; Chứng cứ Lịch sử gốc
      </h3>

      <table className="w-full border-collapse text-xs">
        <thead>
          <tr className="border-b-2 border-[#1A1918]">
            <th className="py-2 pr-3 text-left meta-label text-[9px] w-16">MÃ</th>
            <th className="py-2 pr-3 text-left meta-label text-[9px] w-[42%]">
              LUẬN ĐIỆU SAI TRÁI / CẮT GHÉP
            </th>
            <th className="py-2 text-left meta-label text-[9px]">
              CHỨNG CỨ GỐC XÁC THỰC
            </th>
          </tr>
        </thead>
        <tbody>
          {visible.map((c) => (
            <tr
              key={c.id}
              className="border-b border-[rgba(26,25,24,0.2)] align-top monograph-avoid-break"
            >
              <td className="py-3 pr-3 meta-label text-[10px] text-[#8B2626]">
                {c.caseCode}
              </td>
              <td className="py-3 pr-3">
                <strong className="block mb-1">{c.topic}</strong>
                {c.falseClaimSummary}
              </td>
              <td className="py-3">
                {c.verifiedEvidence}
                <div className="meta-label text-[8pt] text-[#4A4742] mt-1">
                  {c.technicalVerificationNote}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};
