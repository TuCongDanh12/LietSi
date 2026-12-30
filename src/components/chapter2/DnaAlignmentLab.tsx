import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Lock } from 'lucide-react';
import { audioManager } from '../../engine/audioManager';
import type { VerifiedReunionCase } from '../../types/content';
import { InlineCitationBadge } from '../shared/InlineCitationBadge';

interface DnaAlignmentLabProps {
  verifiedReunionCase?: VerifiedReunionCase;
}

// 12 vị trí locus sinh học cố định (tính theo % chiều rộng)
const LOCI_POSITIONS = [8, 15, 23, 30, 38, 46, 53, 61, 69, 77, 85, 92];
const DEGRADED_INDICES = new Set([2, 5, 9]); // Một số vạch bị mờ/đứt gãy do phân hủy thời gian
const TARGET_DECODED_TEXT =
  'TỪ MÃ SỐ LƯU TRỮ → TRẢ LẠI HỌ TÊN, QUÊ QUÁN VÀ NGÀY TRỞ VỀ CHO MỘT CON NGƯỜI';
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export const DnaAlignmentLab: React.FC<DnaAlignmentLabProps> = ({
  verifiedReunionCase,
}) => {
  // offset từ -36 đến +36 (đơn vị %); vị trí khớp hoàn hảo là 0
  const [offset, setOffset] = useState<number>(-24);
  const [locked, setLocked] = useState<boolean>(false);
  const [decodedText, setDecodedText] = useState<string>(
    'MÃ MẪU: CHƯA XÁC ĐỊNH THÔNG TIN'
  );
  const lastTickTimeRef = useRef<number>(0);

  const similarity = useMemo(() => {
    const dist = Math.abs(offset);
    const raw = Math.max(0, Math.min(100, Math.round(100 - (dist / 36) * 100)));
    return raw;
  }, [offset]);

  const handleOffsetChange = (nextRaw: number) => {
    if (locked) return;
    let next = Math.max(-36, Math.min(36, nextRaw));

    // Magnetic snap nhẹ khi tiến sát ngưỡng khớp (> 92%, tức |offset| <= 2.8)
    const potentialSim = 100 - (Math.abs(next) / 36) * 100;
    if (potentialSim > 92) {
      next = 0;
    }

    setOffset(next);

    const now = performance.now();
    if (now - lastTickTimeRef.current > 110 && next !== 0) {
      audioManager.playFoley('tick');
      lastTickTimeRef.current = now;
    }

    const nextSim = Math.round(100 - (Math.abs(next) / 36) * 100);
    if (nextSim >= 98) {
      setLocked(true);
      audioManager.playFoley('candle');
    }
  };

  // Hiệu ứng giải mã ký tự mượt trong 900ms khi đạt LOCKED
  useEffect(() => {
    if (!locked) return;

    const finalString = verifiedReunionCase
      ? `${verifiedReunionCase.fullName} — ${verifiedReunionCase.hometown} (Xác định danh tính năm ${verifiedReunionCase.identifiedYear})`
      : TARGET_DECODED_TEXT;

    const start = performance.now();
    const duration = 900;
    let rafId = 0;

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const revealedCount = Math.floor(progress * finalString.length);

      let out = '';
      for (let i = 0; i < finalString.length; i++) {
        if (i < revealedCount || finalString[i] === ' ') {
          out += finalString[i];
        } else {
          out += SCRAMBLE_CHARS[(i + Math.floor(now / 45)) % SCRAMBLE_CHARS.length];
        }
      }
      setDecodedText(out);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDecodedText(finalString);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [locked, verifiedReunionCase]);

  const handleReset = () => {
    setLocked(false);
    setOffset(-24);
    setDecodedText('MÃ MẪU: CHƯA XÁC ĐỊNH THÔNG TIN');
  };

  return (
    <div className="py-16 border-t border-[var(--rule-dark)] bg-[#141413]">
      <div className="editorial-container">
        <div className="border border-[var(--rule-dark)] bg-[#1D1C1A] p-6 md:p-8">
          {/* Tuyên bố minh bạch chống bịa đặt */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[var(--rule-dark)]">
            <span className="meta-label text-[11px] text-[var(--accent-brass)]">
              {verifiedReunionCase
                ? 'HỒ SƠ ĐỐI SÁNH ADN ĐÃ XÁC THỰC'
                : 'MÔ PHỎNG TƯƠNG TÁC QUY TRÌNH ĐỐI SÁNH ADN — MINH HỌA KỸ THUẬT'}
            </span>
            <div className="flex items-center gap-3">
              <span className="meta-label text-xs text-[var(--ink-on-dark)]">
                ĐỘ TƯƠNG ĐỒNG MÔ PHỎNG:{' '}
                <strong className="text-[var(--accent-brass)]">
                  {similarity}%
                </strong>
              </span>
              {locked && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[var(--rule-dark)] meta-label text-[10px] text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)] hover:border-[var(--accent-brass)] cursor-pointer"
                >
                  <RotateCcw size={12} strokeWidth={1.25} />
                  <span>Thử lại thao tác đối sánh</span>
                </button>
              )}
            </div>
          </div>

          <h4 className="heading-section text-xl text-[var(--ink-on-dark)] mt-0 mb-2">
            Tự tay căn chỉnh dải locus đối sánh ADN
          </h4>
          <p className="font-prose text-sm text-[var(--ink-on-dark-muted)] mb-6 max-w-2xl">
            Kéo thanh trượt bên dưới (hoặc dùng phím mũi tên Trái / Phải) để dịch chuyển mẫu Ngân hàng gen thân nhân cho tới khi các vạch chỉ thị khớp với mẫu hài cốt liệt sĩ.
          </p>

          {/* Giao diện SVG 2 dải tín hiệu sinh học */}
          <div className="border border-[var(--rule-dark)] bg-[#141413] p-4 md:p-6">
            <div className="meta-label text-[10px] text-[var(--ink-on-dark-muted)] mb-2">
              MẪU HÀI CỐT LIỆT SĨ (ĐÃ PHÂN HỦY MỘT PHẦN QUA THỜI GIAN)
            </div>

            <svg
              viewBox="0 0 800 170"
              className="w-full h-36 md:h-44 block"
              role="img"
              aria-label="Biểu đồ 12 vạch locus đối sánh ADN"
            >
              {/* Đường trục ngang trên & dưới */}
              <line x1="20" y1="45" x2="780" y2="45" stroke="rgba(234,230,223,0.18)" strokeWidth="1" />
              <line x1="20" y1="125" x2="780" y2="125" stroke="rgba(197,155,95,0.25)" strokeWidth="1" />

              {/* Dải trên cố định */}
              {LOCI_POSITIONS.map((posPct, idx) => {
                const x = (posPct / 100) * 760 + 20;
                const isDegraded = DEGRADED_INDICES.has(idx);
                return (
                  <rect
                    key={`top-${idx}`}
                    x={x - 2}
                    y={20}
                    width="4"
                    height={isDegraded ? 32 : 50}
                    fill={isDegraded ? 'rgba(234,230,223,0.3)' : '#EAE6DF'}
                    strokeDasharray={isDegraded ? '2 2' : undefined}
                  />
                );
              })}

              {/* Đường nối dọc khi khóa khớp */}
              {locked &&
                LOCI_POSITIONS.map((posPct, idx) => {
                  const x = (posPct / 100) * 760 + 20;
                  return (
                    <line
                      key={`link-${idx}`}
                      x1={x}
                      y1="52"
                      x2={x}
                      y2="118"
                      stroke="#C59B5F"
                      strokeWidth="1.2"
                      opacity="0.85"
                    />
                  );
                })}

              {/* Dải dưới do người xem điều khiển */}
              {LOCI_POSITIONS.map((posPct, idx) => {
                const shiftedPct = posPct + offset;
                const x = (shiftedPct / 100) * 760 + 20;
                return (
                  <rect
                    key={`bot-${idx}`}
                    x={x - 2}
                    y={100}
                    width="4"
                    height="50"
                    fill="#C59B5F"
                    opacity={x < 10 || x > 790 ? 0.2 : 0.95}
                  />
                );
              })}
            </svg>

            <div className="meta-label text-[10px] text-[var(--accent-brass)] mt-2 text-right">
              MẪU NGÂN HÀNG GEN THÂN NHÂN
            </div>
          </div>

          {/* Thanh trượt căn chỉnh */}
          <div className="mt-5">
            <label htmlFor="dna-align-slider" className="sr-only">
              Thanh trượt căn chỉnh dải locus ADN
            </label>
            <input
              id="dna-align-slider"
              type="range"
              min={-36}
              max={36}
              step={1}
              value={offset}
              disabled={locked}
              onChange={(e) => handleOffsetChange(Number(e.target.value))}
              className="w-full accent-[#C59B5F] cursor-ew-resize disabled:cursor-default"
            />
          </div>

          {/* Hộp trạng thái mã mẫu / kết quả giải mã */}
          <div
            className={`mt-5 p-4 border transition-colors ${
              locked
                ? 'border-[var(--accent-brass)] bg-[#141413]'
                : 'border-[var(--rule-dark)] bg-[#141413]/60'
            }`}
          >
            <div className="flex items-center gap-2 meta-label text-xs text-[var(--accent-brass)]">
              {locked && <Lock size={13} strokeWidth={1.25} />}
              <span>{decodedText}</span>
              {locked && verifiedReunionCase && (
                <InlineCitationBadge sourceId={verifiedReunionCase.sourceId} />
              )}
            </div>
            {locked && !verifiedReunionCase && (
              <p className="font-ui text-xs text-[var(--ink-on-dark-muted)] mt-2 mb-0">
                Đây là mô phỏng trực quan quy trình khoa học của Chiến dịch 500 ngày đêm tìm kiếm, quy tập và xác định danh tính hài cốt liệt sĩ.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
