import React, { useEffect, useState } from 'react';
import { MessageSquarePlus, X } from 'lucide-react';
import { INITIAL_CANDLE_COUNT } from '../../content/chapter3Memorial';
import { tributeRepository } from '../../services/tributeRepository';
import type { TributeMessage } from '../../types/content';
import { formatIntegerVi, formatIsoDateVi } from '../../utils/formatters';
import { HoldToLightCandle } from './HoldToLightCandle';

interface CandleTributePanelProps {
  onCandleLit: () => void;
  onHoldProgress: (progress: number) => void;
}

export const CandleTributePanel: React.FC<CandleTributePanelProps> = ({
  onCandleLit,
  onHoldProgress,
}) => {
  const [candleCount, setCandleCount] = useState<number>(INITIAL_CANDLE_COUNT);
  const [tributes, setTributes] = useState<TributeMessage[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [authorName, setAuthorName] = useState('');
  const [unitOrLocality, setUnitOrLocality] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    void tributeRepository.getCandleCount().then(setCandleCount);
    void tributeRepository.listTributes().then(setTributes);
  }, []);

  const handleLightCandle = async () => {
    const nextCount = await tributeRepository.incrementCandle();
    setCandleCount(nextCount);
    onCandleLit();
    window.setTimeout(() => {
      setDrawerOpen(true);
    }, 800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    const outcome = await tributeRepository.submitTribute({
      authorName,
      unitOrLocality,
      message,
    });

    setSubmitting(false);

    if (!outcome.ok) {
      setFeedback({
        type: 'error',
        text: outcome.error ?? 'Không thể gửi lời tri ân.',
      });
      return;
    }

    if (outcome.item) {
      setTributes((prev) => [outcome.item!, ...prev]);
    }
    setAuthorName('');
    setUnitOrLocality('');
    setMessage('');
    setFeedback({
      type: 'success',
      text: tributeRepository.isOnlineMode
        ? 'Lời tri ân đã được ghi nhận và đang chờ Ban Biên tập duyệt hiển thị công khai.'
        : 'Lời tri ân của bạn đã được lưu trang trọng vào sổ lưu bút cục bộ.',
    });
  };

  return (
    <>
      {/* Thanh nổi tối giản chân không gian tưởng niệm */}
      <div className="border-t border-[var(--rule-dark)] bg-[#141413] text-[#EAE6DF] py-5">
        <div className="editorial-container flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="meta-label text-sm text-[var(--accent-brass)]">
              {formatIntegerVi(candleCount)} NGỌN NẾN ĐÃ ĐƯỢC THẮP
            </div>
            <p className="font-ui text-xs text-[#9E988E] mt-1 mb-0">
              Mỗi ngọn nến là một lời tri ân thầm lặng gửi tới các anh hùng liệt sĩ.
            </p>
          </div>

          <div className="flex flex-wrap items-start gap-4">
            <HoldToLightCandle
              onHoldProgress={onHoldProgress}
              onIgnited={() => void handleLightCandle()}
            />

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-3 border border-[var(--rule-dark)] text-[#EAE6DF] hover:border-[var(--accent-brass)] transition-colors ui-label text-xs uppercase tracking-wider cursor-pointer"
            >
              <MessageSquarePlus size={14} strokeWidth={1.25} />
              <span>Xem & Gửi lưu bút ({tributes.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bảng bên: Danh sách lưu bút & Form gửi */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/65"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Sổ lưu bút tri ân"
            className="relative z-10 w-full max-w-lg h-full overflow-y-auto bg-[var(--bg-paper)] text-[var(--ink-primary)] border-l border-[var(--rule-paper)] p-6 md:p-8 flex flex-col gap-6"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--rule-paper)]">
              <div>
                <p className="meta-label text-[11px] text-[var(--accent-vermilion)] m-0">
                  SỔ LƯU BÚT TRI ÂN
                </p>
                <h3 className="font-display text-2xl text-[var(--ink-primary)] mt-1 mb-0">
                  Gửi lời nhắn tới thế hệ đi trước
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 border border-[var(--rule-paper)] cursor-pointer"
                aria-label="Đóng sổ lưu bút"
              >
                <X size={16} strokeWidth={1.25} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 pb-6 border-b border-[var(--rule-paper)]">
              <div>
                <label
                  htmlFor="tribute-author"
                  className="block meta-label text-[11px] text-[var(--ink-secondary)] mb-1.5"
                >
                  Họ và tên (bắt buộc)
                </label>
                <input
                  id="tribute-author"
                  type="text"
                  required
                  maxLength={60}
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="VD: Nguyễn Văn Minh"
                  className="w-full px-3 py-2 border border-[var(--rule-paper)] bg-white text-sm font-ui text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="tribute-unit"
                  className="block meta-label text-[11px] text-[var(--ink-secondary)] mb-1.5"
                >
                  Đơn vị / Địa phương (không bắt buộc)
                </label>
                <input
                  id="tribute-unit"
                  type="text"
                  maxLength={80}
                  value={unitOrLocality}
                  onChange={(e) => setUnitOrLocality(e.target.value)}
                  placeholder="VD: Học viện Kỹ thuật và Công nghệ an ninh"
                  className="w-full px-3 py-2 border border-[var(--rule-paper)] bg-white text-sm font-ui text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="tribute-message"
                    className="meta-label text-[11px] text-[var(--ink-secondary)]"
                  >
                    Lời tri ân (bắt buộc)
                  </label>
                  <span className="meta-label text-[11px] text-[var(--ink-muted)]">
                    {message.length}/280
                  </span>
                </div>
                <textarea
                  id="tribute-message"
                  required
                  maxLength={280}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Viết lời tri ân trang trọng (tối đa 280 ký tự)..."
                  className="w-full px-3 py-2 border border-[var(--rule-paper)] bg-white text-sm font-prose text-[var(--ink-primary)]"
                />
              </div>

              {feedback && (
                <div
                  className={`p-3 border text-xs font-ui ${
                    feedback.type === 'error'
                      ? 'border-[var(--accent-vermilion)] text-[var(--accent-vermilion)] bg-[#8B2626]/5'
                      : 'border-[var(--accent-brass)] text-[var(--ink-primary)] bg-[var(--bg-paper-elevated)]'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 px-4 bg-[var(--ink-primary)] text-[var(--bg-paper)] hover:bg-[var(--accent-vermilion)] transition-colors ui-label text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50"
              >
                {submitting ? 'Đang gửi...' : 'Gửi lời tri ân'}
              </button>
            </form>

            {/* Danh sách lưu bút */}
            <div className="space-y-4">
              <div className="meta-label text-[11px] text-[var(--ink-muted)]">
                NHỮNG DÒNG LƯU BÚT ĐÃ GHI NHẬN
              </div>
              {tributes.map((item) => (
                <div
                  key={item.id}
                  className="p-4 border border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)]"
                >
                  <p className="font-prose text-sm leading-relaxed text-[var(--ink-primary)] m-0">
                    “{item.message}”
                  </p>
                  <div className="mt-3 pt-2 border-t border-[var(--rule-paper)] flex flex-wrap items-center justify-between gap-2">
                    <span className="font-ui text-xs font-medium text-[var(--ink-primary)]">
                      {item.authorName} · {item.unitOrLocality}
                    </span>
                    <span className="meta-label text-[10px] text-[var(--ink-muted)]">
                      {formatIsoDateVi(item.createdAtIso)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
