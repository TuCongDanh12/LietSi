import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { CHAPTER_NAV_ITEMS, SITE_META } from '../../content/siteMeta';

interface ChapterDrawerProps {
  open: boolean;
  activeSectionId: string;
  cleanStageMode?: boolean;
  onToggleCleanStage?: () => void;
  onClose: () => void;
  onSelectSection: (sectionId: string) => void;
}

export const ChapterDrawer: React.FC<ChapterDrawerProps> = ({
  open,
  activeSectionId,
  cleanStageMode = false,
  onToggleCleanStage,
  onClose,
  onSelectSection,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-black/60"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mục lục tác phẩm"
        className="relative z-10 w-full max-w-md h-full overflow-y-auto bg-[var(--bg-paper)] text-[var(--ink-primary)] border-r border-[var(--rule-paper)] flex flex-col justify-between p-6 md:p-8"
      >
        <div>
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--rule-paper)]">
            <div>
              <p className="meta-label text-[var(--accent-vermilion)] m-0">
                MỤC LỤC HỒ SƠ
              </p>
              <h2 className="font-display text-xl text-[var(--ink-primary)] mt-1 mb-0">
                {SITE_META.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 border border-[var(--rule-paper)] hover:border-[var(--ink-primary)] cursor-pointer"
              aria-label="Đóng mục lục"
            >
              <X size={16} strokeWidth={1.25} />
            </button>
          </div>

          <nav className="mt-6 space-y-1" aria-label="Điều hướng các chương">
            {CHAPTER_NAV_ITEMS.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectSection(item.id);
                    onClose();
                  }}
                  className={`w-full text-left px-3 py-3 border-l-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[var(--accent-vermilion)] bg-[var(--bg-paper-elevated)]'
                      : 'border-transparent hover:border-[var(--rule-paper)] hover:bg-black/[0.03]'
                  }`}
                >
                  <div className="meta-label text-[11px] text-[var(--accent-vermilion)]">
                    {item.code}
                  </div>
                  <div className="font-display text-base text-[var(--ink-primary)] mt-0.5">
                    {item.title}
                  </div>
                  <div className="font-ui text-xs text-[var(--ink-muted)] mt-0.5">
                    {item.subtitle}
                  </div>
                </button>
              );
            })}
          </nav>
          <div className="mt-6 pt-5 border-t border-[var(--rule-paper)] space-y-2">
            <p className="meta-label text-[10px] text-[var(--ink-muted)] m-0">
              TRUY CẬP CHUYÊN SÂU
            </p>
            <a
              href="#/vault"
              onClick={onClose}
              className="block px-3 py-2 border border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)] hover:border-[var(--accent-vermilion)] ui-label text-xs text-[var(--ink-primary)]"
            >
              KHO HỒ SƠ MỞ RỘNG (6 PHẦN)
            </a>
            <a
              href="#/print-book"
              onClick={onClose}
              className="block px-3 py-2 border border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)] hover:border-[var(--accent-vermilion)] ui-label text-xs text-[var(--ink-primary)]"
            >
              BẢN SÁCH CHUYÊN KHẢO A4
            </a>
            {onToggleCleanStage && (
              <button
                type="button"
                onClick={() => {
                  onToggleCleanStage();
                  onClose();
                }}
                className="w-full text-left px-3 py-2 border border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)] hover:border-[var(--accent-vermilion)] ui-label text-xs text-[var(--ink-primary)] cursor-pointer"
              >
                {cleanStageMode
                  ? 'THOÁT CHẾ ĐỘ QUAY SÂN KHẤU (SHIFT+V)'
                  : 'CHẾ ĐỘ QUAY SÂN KHẤU (SHIFT+V)'}
              </button>
            )}
          </div>
        </div>

        <div className="pt-6 mt-8 border-t border-[var(--rule-paper)]">
          <p className="meta-label text-[11px] text-[var(--ink-muted)] m-0">
            {SITE_META.institution}
          </p>
          <p className="font-ui text-xs text-[var(--ink-secondary)] mt-1 mb-0">
            {SITE_META.anniversaryRange}
          </p>
        </div>
      </aside>
    </div>
  );
};
