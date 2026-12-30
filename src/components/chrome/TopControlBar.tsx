import React from 'react';
import { Menu, Volume2, VolumeX, Mic, MicOff, Captions } from 'lucide-react';

interface TopControlBarProps {
  activeSectionCode: string;
  scrollProgress: number; // 0..100
  soundEnabled: boolean;
  voiceEnabled: boolean;
  subtitleEnabled: boolean;
  onToggleDrawer: () => void;
  onToggleSound: () => void;
  onToggleVoice: () => void;
  onToggleSubtitle: () => void;
}

export const TopControlBar: React.FC<TopControlBarProps> = ({
  activeSectionCode,
  scrollProgress,
  soundEnabled,
  voiceEnabled,
  subtitleEnabled,
  onToggleDrawer,
  onToggleSound,
  onToggleVoice,
  onToggleSubtitle,
}) => {
  return (
    <header
      className="no-print fixed top-0 left-0 right-0 z-40 h-12 border-b border-[var(--surface-rule)] backdrop-blur-sm transition-colors duration-700"
      style={{
        backgroundColor:
          'color-mix(in srgb, var(--surface-bg) 88%, transparent)',
      }}
    >
      <div className="editorial-container h-full flex items-center justify-between gap-3">
        {/* Trái: Nút Mục lục & lối vào Kho hồ sơ / Sách in */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleDrawer}
            className="flex items-center gap-2 ui-label text-[var(--surface-ink)] hover:text-[var(--accent-brass)] transition-colors cursor-pointer"
            aria-label="Mở mục lục chương"
          >
            <Menu size={16} strokeWidth={1.25} />
            <span className="tracking-wider uppercase text-xs">Mục lục</span>
          </button>

          <a
            href="#/vault"
            className="hidden lg:inline-block meta-label text-[10px] text-[var(--surface-ink-secondary)] hover:text-[var(--accent-brass)] transition-colors border-l border-[var(--surface-rule)] pl-3"
          >
            KHO HỒ SƠ
          </a>
          <a
            href="#/print-book"
            className="hidden lg:inline-block meta-label text-[10px] text-[var(--surface-ink-secondary)] hover:text-[var(--accent-brass)] transition-colors"
          >
            SÁCH IN A4
          </a>
        </div>

        {/* Giữa: Mã phân đoạn hiện tại */}
        <div className="hidden sm:block meta-label text-[var(--surface-ink-secondary)] truncate max-w-[42vw]">
          {activeSectionCode}
        </div>

        {/* Phải: 3 nút điều khiển âm thanh / giọng đọc / phụ đề */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            className="flex items-center gap-1.5 px-2 py-1 border border-[var(--surface-rule)] ui-label text-[11px] uppercase tracking-wider text-[var(--surface-ink)] hover:border-[var(--accent-brass)] transition-colors cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 size={13} strokeWidth={1.25} className="text-[var(--accent-brass)]" />
            ) : (
              <VolumeX size={13} strokeWidth={1.25} />
            )}
            <span className="hidden md:inline">
              Âm thanh: {soundEnabled ? 'Bật' : 'Tắt'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleVoice}
            aria-pressed={voiceEnabled}
            className="flex items-center gap-1.5 px-2 py-1 border border-[var(--surface-rule)] ui-label text-[11px] uppercase tracking-wider text-[var(--surface-ink)] hover:border-[var(--accent-brass)] transition-colors cursor-pointer"
          >
            {voiceEnabled ? (
              <Mic size={13} strokeWidth={1.25} className="text-[var(--accent-brass)]" />
            ) : (
              <MicOff size={13} strokeWidth={1.25} />
            )}
            <span className="hidden md:inline">
              Giọng đọc: {voiceEnabled ? 'Bật' : 'Tắt'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleSubtitle}
            aria-pressed={subtitleEnabled}
            className={`flex items-center gap-1.5 px-2 py-1 border ui-label text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
              subtitleEnabled
                ? 'border-[var(--accent-brass)] text-[var(--surface-ink)]'
                : 'border-[var(--surface-rule)] text-[var(--surface-ink-secondary)]'
            }`}
          >
            <Captions size={13} strokeWidth={1.25} />
            <span className="hidden md:inline">
              Phụ đề: {subtitleEnabled ? 'Bật' : 'Tắt'}
            </span>
          </button>
        </div>
      </div>

      {/* Thanh tiến trình đọc mảnh 2px */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-[var(--accent-brass)] transition-[width] duration-150 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Tiến độ đọc ký sự"
      />
    </header>
  );
};
