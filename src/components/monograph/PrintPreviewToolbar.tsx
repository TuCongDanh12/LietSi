import React from 'react';
import { ArrowLeft, Printer, AlertTriangle } from 'lucide-react';
import { navigateToRoute } from '../../hooks/useHashRoute';

interface PrintPreviewToolbarProps {
  totalParts: number;
  verifiedCount: number;
  totalSources: number;
  pendingCount: number;
  hidePendingMarkers: boolean;
  onToggleHidePending: () => void;
}

export const PrintPreviewToolbar: React.FC<PrintPreviewToolbarProps> = ({
  totalParts,
  verifiedCount,
  totalSources,
  pendingCount,
  hidePendingMarkers,
  onToggleHidePending,
}) => {
  return (
    <div className="no-print sticky top-0 z-40 bg-[#141413] text-[#EAE6DF] border-b border-[rgba(234,230,223,0.18)] py-2.5 px-4">
      <div className="editorial-container flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigateToRoute('/')}
            className="inline-flex items-center gap-1.5 ui-label text-xs uppercase tracking-wider text-[#EAE6DF] hover:text-[var(--accent-brass)] cursor-pointer"
          >
            <ArrowLeft size={14} strokeWidth={1.25} />
            <span>Trục chính</span>
          </button>

          <button
            type="button"
            onClick={() => navigateToRoute('/vault')}
            className="ui-label text-xs uppercase tracking-wider text-[#9E988E] hover:text-[#EAE6DF] cursor-pointer"
          >
            Kho Hồ sơ
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 meta-label text-[11px]">
          <span>Số phần: {totalParts}</span>
          <span>|</span>
          <span className="text-[var(--accent-brass)]">
            Nguồn xác thực: {verifiedCount} / {totalSources}
          </span>
          <span>|</span>
          <span className={pendingCount > 0 ? 'text-[#E07A7A]' : 'text-[var(--accent-brass)]'}>
            Mục chờ bổ sung: {pendingCount}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-1.5 ui-label text-[11px] text-[#9E988E] cursor-pointer">
            <input
              type="checkbox"
              checked={hidePendingMarkers}
              onChange={onToggleHidePending}
              className="accent-[#C59B5F]"
            />
            <span>Ẩn khung đánh dấu [CHỜ BỔ SUNG]</span>
          </label>

          {hidePendingMarkers && pendingCount > 0 && (
            <span
              className="inline-flex items-center gap-1 meta-label text-[10px] text-[#E07A7A]"
              title="Vẫn còn mục chưa xác thực nguồn"
            >
              <AlertTriangle size={12} strokeWidth={1.25} />
              <span>Còn {pendingCount} mục nháp</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[var(--accent-brass)] bg-[var(--accent-brass)] text-[#141413] ui-label text-xs uppercase tracking-wider cursor-pointer"
          >
            <Printer size={13} strokeWidth={1.25} />
            <span>In / Xuất file PDF A4</span>
          </button>
        </div>
      </div>
    </div>
  );
};
