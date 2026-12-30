import React, { useEffect, useState } from 'react';
import { Play, Pause, Mic, BookOpen } from 'lucide-react';
import { audioManager } from '../../engine/audioManager';
import { EditorialText } from '../shared/EditorialText';

interface WitnessAudioCardProps {
  id: string;
  durationLabel: string;
  audioUrl?: string;
  transcript: string;
  recordedContext: string;
}

const WAVEFORM_BARS = [
  14, 24, 18, 36, 28, 42, 22, 34, 46, 30, 18, 38, 44, 26, 20, 32, 40, 24, 16,
  28, 36, 22, 30, 18, 24, 14,
];

export const WitnessAudioCard: React.FC<WitnessAudioCardProps> = ({
  id,
  durationLabel,
  audioUrl,
  transcript,
  recordedContext,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const unsub = audioManager.subscribe((state) => {
      if (state.activeVoiceId !== id && isPlaying) {
        setIsPlaying(false);
      }
    });
    return unsub;
  }, [id, isPlaying]);

  const togglePlay = () => {
    if (isPlaying) {
      audioManager.stopVoice();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      audioManager.playVoice(id, audioUrl, transcript, () => {
        setIsPlaying(false);
      });
    }
  };

  // Thích ứng nguồn trực tuyến: nếu không có file audioUrl, hiển thị dưới dạng
  // Khung Tư liệu Báo chí / Bức thư Lịch sử nổi bật (Archival Feature Box).
  if (!audioUrl) {
    return (
      <div className="my-8 border border-[var(--accent-vermilion)]/50 bg-[var(--surface-elevated)] p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--surface-rule)]">
          <span className="inline-flex items-center gap-2 meta-label text-[var(--accent-vermilion)]">
            <BookOpen size={14} strokeWidth={1.25} />
            <span>KHUNG TƯ LIỆU LỊCH SỬ NỔI BẬT</span>
          </span>
          <span className="meta-label text-[var(--surface-ink-secondary)]">
            {durationLabel}
          </span>
        </div>

        <blockquote className="mt-4 mb-0 pl-4 border-l-2 border-[var(--accent-brass)] font-prose text-base leading-relaxed text-[var(--surface-ink)] whitespace-pre-line">
          <EditorialText text={transcript} />
        </blockquote>

        <p className="font-ui text-xs text-[var(--surface-ink-secondary)] mt-4 mb-0 pt-3 border-t border-[var(--surface-rule)]">
          Nguồn bối cảnh: {recordedContext}
        </p>
      </div>
    );
  }

  return (
    <div className="my-8 border border-[var(--surface-rule)] bg-[var(--surface-elevated)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--surface-rule)]">
        <span className="inline-flex items-center gap-2 meta-label text-[var(--accent-vermilion)]">
          <Mic size={14} strokeWidth={1.25} />
          <span>GHI ÂM NHÂN CHỨNG SỐNG</span>
        </span>
        <span className="meta-label text-[var(--surface-ink-secondary)]">
          THỜI LƯỢNG: {durationLabel}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <button
          type="button"
          onClick={togglePlay}
          className="w-10 h-10 shrink-0 flex items-center justify-center border border-[var(--ink-primary)] bg-[var(--bg-paper)] hover:bg-[var(--accent-vermilion)] hover:text-white hover:border-[var(--accent-vermilion)] transition-colors cursor-pointer"
          aria-label={
            isPlaying ? 'Tạm dừng lời nhân chứng' : 'Nghe lời nhân chứng'
          }
        >
          {isPlaying ? (
            <Pause size={16} strokeWidth={1.25} />
          ) : (
            <Play size={16} strokeWidth={1.25} />
          )}
        </button>

        {/* Biểu đồ sóng âm tối giản SVG */}
        <svg viewBox="0 0 260 52" className="w-full h-12" aria-hidden="true">
          {WAVEFORM_BARS.map((height, idx) => {
            const x = idx * 10 + 2;
            const y = (52 - height) / 2;
            return (
              <rect
                key={idx}
                x={x}
                y={y}
                width="4"
                height={height}
                fill={
                  isPlaying && idx % 2 === 0
                    ? '#8B2626'
                    : 'rgba(26, 25, 24, 0.32)'
                }
              />
            );
          })}
        </svg>
      </div>

      <p className="font-ui text-xs text-[var(--surface-ink-secondary)] mt-3 mb-0">
        {recordedContext}
      </p>

      <div className="mt-4 pt-3 border-t border-[var(--surface-rule)]">
        <p className="meta-label text-[11px] text-[var(--surface-ink-secondary)] mb-1.5">
          BẢN CHÉP LỜI PHỎNG VẤN
        </p>
        <p className="font-prose text-sm leading-relaxed text-[var(--surface-ink)] whitespace-pre-line m-0">
          <EditorialText text={transcript} />
        </p>
      </div>
    </div>
  );
};
