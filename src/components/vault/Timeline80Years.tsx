import React, { useState } from 'react';
import type { TimelineMilestone } from '../../types/monograph';
import { EditorialText } from '../shared/EditorialText';
import { InlineCitationBadge } from '../shared/InlineCitationBadge';

interface Timeline80YearsProps {
  milestones: TimelineMilestone[];
}

const PERIODS: Array<{
  id: TimelineMilestone['period'] | 'ALL';
  label: string;
}> = [
  { id: 'ALL', label: 'Toàn bộ 1947–2027' },
  { id: '1947-1954', label: '1947–1954' },
  { id: '1954-1975', label: '1954–1975' },
  { id: '1975-1986', label: '1975–1986' },
  { id: '1986-2027', label: '1986–2027' },
];

export const Timeline80Years: React.FC<Timeline80YearsProps> = ({
  milestones,
}) => {
  const [period, setPeriod] = useState<TimelineMilestone['period'] | 'ALL'>(
    'ALL'
  );

  const visible =
    period === 'ALL'
      ? milestones
      : milestones.filter((m) => m.period === period);

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h4 className="heading-section text-xl text-[var(--ink-primary)] m-0">
          Biên niên sử 80 năm chính sách &amp; Đền ơn đáp nghĩa
        </h4>
        <div className="flex flex-wrap gap-1">
          {PERIODS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPeriod(p.id)}
              className={`px-2.5 py-1 border meta-label text-[10px] cursor-pointer transition-colors ${
                period === p.id
                  ? 'border-[var(--accent-vermilion)] bg-[var(--bg-paper-elevated)] text-[var(--accent-vermilion)]'
                  : 'border-[var(--rule-paper)] text-[var(--ink-secondary)]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-l border-[var(--rule-paper)]">
        {visible.map((m) => (
          <div
            key={m.id}
            className="grid grid-cols-1 md:grid-cols-12 border-r border-b border-[var(--rule-paper)]"
          >
            <div className="md:col-span-3 p-4 bg-[var(--bg-paper-elevated)] border-b md:border-b-0 md:border-r border-[var(--rule-paper)]">
              <div className="meta-label text-xs text-[var(--accent-vermilion)]">
                {m.yearLabel}
              </div>
              <div className="font-display text-base text-[var(--ink-primary)] mt-1">
                {m.title}
              </div>
            </div>
            <div className="md:col-span-5 p-4 border-b md:border-b-0 md:border-r border-[var(--rule-paper)]">
              <div className="meta-label text-[10px] text-[var(--ink-muted)] mb-1">
                CHÍNH SÁCH / SỰ KIỆN
              </div>
              <p className="font-prose text-sm text-[var(--ink-primary)] m-0">
                <EditorialText text={m.policyOrEventSummary} />
                <InlineCitationBadge sourceId={m.sourceId} />
              </p>
            </div>
            <div className="md:col-span-4 p-4">
              <div className="meta-label text-[10px] text-[var(--ink-muted)] mb-1">
                Ý NGHĨA ĐỐI VỚI LỰC LƯỢNG CAND
              </div>
              <p className="font-prose text-sm text-[var(--ink-secondary)] m-0">
                {m.candSignificance}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
