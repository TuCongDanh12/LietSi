import React from 'react';
import type { FactCheckCase } from '../../types/monograph';
import { EditorialText } from '../shared/EditorialText';
import { InlineCitationBadge } from '../shared/InlineCitationBadge';

interface FactCheckDossierViewProps {
  cases: FactCheckCase[];
}

export const FactCheckDossierView: React.FC<FactCheckDossierViewProps> = ({
  cases,
}) => {
  return (
    <div className="space-y-6">
      {cases.map((item) => (
        <div
          key={item.id}
          className="border border-[var(--rule-paper)] bg-[var(--bg-paper)]"
        >
          <div className="px-4 py-2.5 border-b border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)] flex flex-wrap items-center justify-between gap-2">
            <span className="meta-label text-[11px] text-[var(--accent-vermilion)]">
              {item.caseCode} // {item.topic}
            </span>
            <span className="meta-label text-[10px] text-[var(--ink-muted)]">
              {item.verificationStatus === 'verified'
                ? 'ĐÃ ĐỐI CHỨNG'
                : 'CHỜ BỔ SUNG NGUỒN'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--rule-paper)]">
            {/* Cột trái: Luận điệu sai trái */}
            <div className="p-4 bg-[#E9E7E2] border-l-2 border-[var(--accent-vermilion)]">
              <div className="meta-label text-[10px] text-[var(--accent-vermilion)] mb-1.5">
                LUẬN ĐIỆU SAI TRÁI / CẮT GHÉP
              </div>
              <p className="font-prose text-sm text-[var(--ink-primary)] m-0">
                <EditorialText text={item.falseClaimSummary} />
              </p>
            </div>

            {/* Cột phải: Chứng cứ gốc xác thực */}
            <div className="p-4 bg-[#FAF6EC] border-l-2 border-[var(--accent-brass)]">
              <div className="meta-label text-[10px] text-[#8C6429] mb-1.5">
                CHỨNG CỨ GỐC XÁC THỰC
              </div>
              <p className="font-prose text-sm text-[var(--ink-primary)] m-0">
                <EditorialText text={item.verifiedEvidence} />
                {item.sourceIds.map((sid) => (
                  <InlineCitationBadge key={sid} sourceId={sid} />
                ))}
              </p>
              <p className="font-ui text-xs text-[var(--ink-muted)] mt-2 mb-0 italic">
                {item.technicalVerificationNote}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
