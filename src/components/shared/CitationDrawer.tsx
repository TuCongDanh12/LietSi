import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FileText, ExternalLink } from 'lucide-react';
import type { ArchivalSource } from '../../types/content';

interface CitationDrawerProps {
  sources: ArchivalSource[];
  label?: string;
}

export const CitationDrawer: React.FC<CitationDrawerProps> = ({
  sources,
  label = 'Nguồn tư liệu & Đối chiếu lịch sử',
}) => {
  const [open, setOpen] = useState(false);

  if (sources.length === 0) return null;

  return (
    <div className="mt-8 border border-[var(--surface-rule)] bg-[var(--surface-elevated)]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center justify-between px-4 py-3 text-left ui-label text-[var(--surface-ink)] hover:bg-black/5 transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-2.5">
          <FileText size={15} strokeWidth={1.25} className="text-[var(--accent-vermilion)]" />
          <span>{label}</span>
          <span className="meta-label text-[var(--surface-ink-secondary)]">
            ({sources.length})
          </span>
        </span>
        {open ? (
          <ChevronUp size={16} strokeWidth={1.25} />
        ) : (
          <ChevronDown size={16} strokeWidth={1.25} />
        )}
      </button>

      {open && (
        <div className="px-4 py-4 border-t border-[var(--surface-rule)] space-y-4">
          {sources.map((src) => (
            <div
              key={src.id}
              className="pb-3 last:pb-0 border-b last:border-b-0 border-[var(--surface-rule)]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <span className="meta-label text-[var(--accent-vermilion)]">
                  {src.archiveCode}
                </span>
                <span className="meta-label text-[var(--surface-ink-secondary)]">
                  {src.publishedDate}
                </span>
              </div>
              <p className="font-prose text-sm font-medium text-[var(--surface-ink)] m-0">
                {src.title}
              </p>
              <p className="font-ui text-xs text-[var(--surface-ink-secondary)] mt-1 mb-0">
                Tác giả / Cơ quan: {src.authorOrAgency} — {src.publisher}
              </p>
              <p className="font-ui text-xs text-[var(--surface-ink-secondary)] mt-1 mb-0 italic">
                Đối chiếu ({src.verificationStatus.toUpperCase()}): {src.verificationNote}
              </p>
              {src.url && (
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-1.5 font-mono-archival text-[11px] text-[var(--accent-vermilion)] underline underline-offset-2 break-all hover:opacity-80"
                >
                  <span>{src.url}</span>
                  <ExternalLink size={11} strokeWidth={1.25} className="shrink-0" />
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
