import React, { useRef, useState } from 'react';
import { MoveHorizontal, ShieldCheck } from 'lucide-react';
import { RESTORATION_META, RESTORATION_PAIRS } from '../../content/chapter2Campaign';
import { ArchivalPlate } from '../shared/ArchivalPlate';
import { EditorialText } from '../shared/EditorialText';

export const RestorationSlider: React.FC = () => {
  const [pairIdx, setPairIdx] = useState(0);
  const [splitPercent, setSplitPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const pair = RESTORATION_PAIRS[pairIdx] ?? RESTORATION_PAIRS[0]!;

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(4, Math.min(96, Math.round(pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((p) => Math.min(96, p + 4));
    }
  };

  return (
    <div
      id="chapter-2-restoration"
      data-section-code="CHƯƠNG 02 // NHỊP 2.3"
      className="py-20 md:py-28 border-t border-[var(--rule-dark)]"
    >
      <div className="editorial-container">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="meta-label text-[var(--accent-brass)]">
              NHỊP 2.3 // {RESTORATION_META.eyebrow}
            </span>
            <h3 className="heading-chapter text-[var(--ink-on-dark)] mt-2 mb-0">
              {RESTORATION_META.title}
            </h3>
            <p className="prose-body text-sm text-[var(--ink-on-dark-muted)] mt-3 mb-0">
              {RESTORATION_META.intro}
            </p>
          </div>

          {/* Nút chuyển giữa các cặp ảnh */}
          <div className="flex items-center gap-2">
            {RESTORATION_PAIRS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPairIdx(idx);
                  setSplitPercent(50);
                }}
                className={`px-3 py-1.5 border meta-label text-xs cursor-pointer transition-colors ${
                  idx === pairIdx
                    ? 'border-[var(--accent-brass)] text-[var(--ink-on-dark)] bg-[#1D1C1A]'
                    : 'border-[var(--rule-dark)] text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]'
                }`}
              >
                TƯ LIỆU 0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Thanh trượt đối chiếu Trước - Sau */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              role="slider"
              tabIndex={0}
              aria-label="Thanh trượt đối chiếu ảnh trước và sau phục chế"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={splitPercent}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onKeyDown={handleKeyDown}
              className="relative w-full overflow-hidden border border-[var(--rule-dark)] select-none touch-none cursor-ew-resize"
            >
              {/* Lớp Sau phục chế (nền đầy đủ) */}
              <ArchivalPlate
                imageUrl={pair.afterImageUrl}
                title={`${pair.subjectName} — Sau phục chế`}
                archiveCode="SAU PHỤC CHẾ"
                aspectRatio="4/3"
                variant="restoration-after"
              />

              {/* Lớp Ảnh gốc (clip theo splitPercent) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
                  filter:
                    pair.beforeImageUrl &&
                    pair.beforeImageUrl === pair.afterImageUrl
                      ? 'sepia(0.85) contrast(0.78) brightness(1.06) blur(0.4px)'
                      : undefined,
                }}
              >
                <ArchivalPlate
                  imageUrl={pair.beforeImageUrl}
                  title={`${pair.subjectName} — Ảnh gốc`}
                  archiveCode="ẢNH GỐC"
                  aspectRatio="4/3"
                  variant="restoration-before"
                />
              </div>

              {/* Nhãn góc trên */}
              <div className="pointer-events-none absolute top-3 left-3 px-2 py-1 bg-[#141413]/85 border border-[var(--rule-dark)] meta-label text-[10px] text-[var(--ink-on-dark)]">
                ẢNH GỐC TƯ LIỆU
              </div>
              <div className="pointer-events-none absolute top-3 right-3 px-2 py-1 bg-[#141413]/85 border border-[var(--accent-brass)] meta-label text-[10px] text-[var(--accent-brass)]">
                SAU PHỤC CHẾ VẬT LÝ
              </div>

              {/* Đường kẻ dọc mảnh 1px màu đồng & tay nắm */}
              <div
                className="pointer-events-none absolute top-0 bottom-0 w-[1px] bg-[var(--accent-brass)]"
                style={{ left: `${splitPercent}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#141413] border border-[var(--accent-brass)] flex items-center justify-center text-[var(--accent-brass)]">
                  <MoveHorizontal size={14} strokeWidth={1.25} />
                </div>
              </div>
            </div>

            <p className="meta-label text-[11px] text-[var(--ink-on-dark-muted)] mt-2.5">
              Kéo thanh trượt hoặc dùng phím mũi tên Trái / Phải để đối chiếu ({splitPercent}%)
            </p>
          </div>

          {/* Nhật ký kỹ thuật & Tuyên bố đạo đức */}
          <div className="lg:col-span-5 space-y-5">
            <div className="border border-[var(--rule-dark)] bg-[#1D1C1A] p-5">
              <div className="meta-label text-[11px] text-[var(--accent-brass)] mb-1">
                {pair.eraLabel}
              </div>
              <h4 className="font-display text-xl text-[var(--ink-on-dark)] m-0">
                <EditorialText text={pair.subjectName} />
              </h4>
              <p className="font-prose text-sm text-[var(--ink-on-dark-muted)] mt-3 mb-0">
                {pair.damageSummary}
              </p>

              <div className="mt-5 pt-4 border-t border-[var(--rule-dark)]">
                <p className="meta-label text-[11px] text-[var(--ink-on-dark)] mb-2.5">
                  NHẬT KÝ KỸ THUẬT PHỤC CHẾ
                </p>
                <ul className="space-y-2 pl-4 m-0 list-disc text-xs font-ui text-[var(--ink-on-dark-muted)]">
                  {pair.restorationLog.map((step, i) => (
                    <li key={i} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border border-[var(--accent-brass)] bg-[#141413] p-5">
              <div className="flex items-center gap-2 meta-label text-[11px] text-[var(--accent-brass)] mb-2">
                <ShieldCheck size={14} strokeWidth={1.25} />
                <span>TUYÊN BỐ ĐẠO ĐỨC PHỤC CHẾ</span>
              </div>
              <p className="font-prose text-sm leading-relaxed text-[var(--ink-on-dark)] m-0">
                {pair.ethicsStatement}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
