import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, Copy, Check, ShieldCheck, Clock, X } from 'lucide-react';
import { ALL_ARCHIVAL_SOURCES } from '../../content/sourcesRegistry';

interface InlineCitationBadgeProps {
  sourceId: string;
  factChecked?: string;
}

export const InlineCitationBadge: React.FC<InlineCitationBadgeProps> = ({
  sourceId,
  factChecked,
}) => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number }>({
    top: 0,
    left: 0,
  });

  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  const source = ALL_ARCHIVAL_SOURCES.find((s) => s.id === sourceId);

  useLayoutEffect(() => {
    if (!open || !buttonRef.current) return;

    const updatePosition = () => {
      if (!buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const popW = Math.min(340, window.innerWidth - 32);
      const popH = popoverRef.current?.offsetHeight ?? 220;

      let left = rect.left;
      if (left + popW > window.innerWidth - 16) {
        left = window.innerWidth - popW - 16;
      }
      if (left < 16) left = 16;

      let top = rect.bottom + 8;
      if (top + popH > window.innerHeight - 16 && rect.top - popH - 8 > 16) {
        top = rect.top - popH - 8;
      }

      setCoords({ top, left });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        buttonRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!source) return null;

  const isVerified = source.verificationStatus === 'verified';

  const handleCopyUrl = () => {
    if (!source.url) return;
    void navigator.clipboard?.writeText(source.url).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <span className="relative inline-block align-baseline ml-1.5">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`inline-flex items-center px-1.5 py-0.5 border meta-label text-[10px] leading-none cursor-pointer transition-colors ${
          isVerified
            ? 'border-[var(--accent-brass)] text-[var(--accent-brass)] hover:bg-[var(--accent-brass)] hover:text-[#141413]'
            : 'border-[var(--accent-vermilion)] text-[var(--accent-vermilion)] hover:bg-[var(--accent-vermilion)] hover:text-white'
        }`}
        title={`Xem trích dẫn nguồn ${source.archiveCode}`}
      >
        [{source.archiveCode}]
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label={`Chi tiết nguồn ${source.archiveCode}`}
            style={{
              position: 'fixed',
              top: `${coords.top}px`,
              left: `${coords.left}px`,
              width: 'min(340px, calc(100vw - 32px))',
            }}
            className="z-[100] bg-[var(--bg-paper)] text-[var(--ink-primary)] border border-[var(--ink-primary)] p-4 text-left shadow-md"
          >
            <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-[var(--rule-paper)]">
              <span className="meta-label text-[10px] text-[var(--ink-secondary)]">
                {source.archiveCode}
              </span>
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 meta-label text-[10px] ${
                    isVerified
                      ? 'text-[#8C6429]'
                      : 'text-[var(--accent-vermilion)]'
                  }`}
                >
                  {isVerified ? (
                    <>
                      <ShieldCheck size={11} strokeWidth={1.25} />
                      <span>ĐÃ ĐỐI CHIẾU NGUỒN</span>
                    </>
                  ) : (
                    <>
                      <Clock size={11} strokeWidth={1.25} />
                      <span>CHỜ BỔ SUNG NGUỒN</span>
                    </>
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-0.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                  aria-label="Đóng trích dẫn"
                >
                  <X size={12} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <p className="font-prose text-xs font-medium text-[var(--ink-primary)] m-0 leading-snug">
              {source.title}
            </p>

            <dl className="mt-2.5 space-y-1 text-[11px] font-ui text-[var(--ink-secondary)]">
              <div>
                <dt className="inline font-medium">Cơ quan / Tác giả: </dt>
                <dd className="inline m-0">{source.authorOrAgency}</dd>
              </div>
              <div>
                <dt className="inline font-medium">Công bố: </dt>
                <dd className="inline m-0">
                  {source.publisher} ({source.publishedDate})
                </dd>
              </div>
              {factChecked && (
                <div className="pt-1 border-t border-[var(--rule-paper)]">
                  <dt className="inline font-medium">Dữ kiện đối chiếu: </dt>
                  <dd className="inline m-0 italic">{factChecked}</dd>
                </div>
              )}
            </dl>

            {source.url && (
              <div className="mt-3 pt-2 border-t border-[var(--rule-paper)] flex items-center justify-between gap-2">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-archival text-[10px] text-[var(--accent-vermilion)] underline underline-offset-2 truncate hover:opacity-80"
                >
                  {source.url}
                </a>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="p-1 border border-[var(--rule-paper)] hover:border-[var(--ink-primary)] cursor-pointer"
                    aria-label="Sao chép đường dẫn nguồn"
                  >
                    {copied ? (
                      <Check size={12} strokeWidth={1.25} />
                    ) : (
                      <Copy size={12} strokeWidth={1.25} />
                    )}
                  </button>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 border border-[var(--accent-vermilion)] text-[var(--accent-vermilion)] hover:bg-[var(--accent-vermilion)] hover:text-white meta-label text-[9px]"
                    aria-label="Mở liên kết nguồn trong tab mới"
                  >
                    <span>Mở</span>
                    <ExternalLink size={10} strokeWidth={1.25} />
                  </a>
                </div>
              </div>
            )}
          </div>,
          document.body
        )}
    </span>
  );
};
