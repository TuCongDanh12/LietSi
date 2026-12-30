import React from 'react';
import { Search } from 'lucide-react';
import type { MonographPartId } from '../../types/monograph';

export type VaultStatusFilter = 'ALL' | 'verified' | 'pending';

interface VaultFilterBarProps {
  selectedPart: MonographPartId | 'ALL';
  statusFilter: VaultStatusFilter;
  searchQuery: string;
  onPartChange: (part: MonographPartId | 'ALL') => void;
  onStatusChange: (status: VaultStatusFilter) => void;
  onSearchChange: (q: string) => void;
}

const PART_OPTIONS: Array<{ id: MonographPartId | 'ALL'; label: string }> = [
  { id: 'ALL', label: 'Tất cả' },
  { id: 'PART_1', label: 'Phần I' },
  { id: 'PART_2', label: 'Phần II' },
  { id: 'PART_3', label: 'Phần III' },
  { id: 'PART_4', label: 'Phần IV' },
  { id: 'PART_5', label: 'Phần V' },
  { id: 'PART_6', label: 'Phần VI' },
];

export const VaultFilterBar: React.FC<VaultFilterBarProps> = ({
  selectedPart,
  statusFilter,
  searchQuery,
  onPartChange,
  onStatusChange,
  onSearchChange,
}) => {
  return (
    <div className="sticky top-12 z-30 bg-[var(--bg-paper)]/95 backdrop-blur-sm border-b border-[var(--rule-paper)] py-3">
      <div className="editorial-container flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Lọc theo Phần I–VI */}
        <div className="flex flex-wrap items-center gap-1">
          {PART_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onPartChange(opt.id)}
              className={`px-2.5 py-1 border meta-label text-[11px] cursor-pointer transition-colors ${
                selectedPart === opt.id
                  ? 'border-[var(--accent-vermilion)] bg-[var(--bg-paper-elevated)] text-[var(--accent-vermilion)]'
                  : 'border-[var(--rule-paper)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Lọc trạng thái xác thực & tìm kiếm cục bộ */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            {(
              [
                { id: 'ALL', label: 'Mọi trạng thái' },
                { id: 'verified', label: 'Đã xác thực' },
                { id: 'pending', label: 'Chờ bổ sung' },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => onStatusChange(st.id)}
                className={`px-2.5 py-1 border ui-label text-[11px] cursor-pointer transition-colors ${
                  statusFilter === st.id
                    ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-paper)]'
                    : 'border-[var(--rule-paper)] text-[var(--ink-secondary)]'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search
              size={13}
              strokeWidth={1.25}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm tên, địa danh, mã TL-..."
              aria-label="Tìm kiếm trong kho hồ sơ"
              className="pl-8 pr-3 py-1 border border-[var(--rule-paper)] bg-white text-xs font-ui text-[var(--ink-primary)] w-56"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
