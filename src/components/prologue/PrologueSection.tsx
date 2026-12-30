import React, { useEffect, useState } from 'react';
import { Volume2, ArrowDown } from 'lucide-react';
import { PROLOGUE_DATA } from '../../content/prologue';
import { SITE_META } from '../../content/siteMeta';

interface PrologueSectionProps {
  onStartWithAudio: () => void;
  onStartMuted: () => void;
}

export const PrologueSection: React.FC<PrologueSectionProps> = ({
  onStartWithAudio,
  onStartMuted,
}) => {
  const [visibleLines, setVisibleLines] = useState<number>(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reduced) {
      setVisibleLines(PROLOGUE_DATA.lines.length);
      return;
    }

    const timers: number[] = [];
    PROLOGUE_DATA.lines.forEach((_, idx) => {
      const t = window.setTimeout(() => {
        setVisibleLines((prev) => Math.max(prev, idx + 1));
      }, 450 + idx * 900);
      timers.push(t);
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <section
      id="prologue"
      data-section-code={PROLOGUE_DATA.code}
      data-theme="charcoal"
      data-theme-target="charcoal"
      className="min-h-[100svh] flex flex-col justify-center py-24 md:py-28 bg-[var(--bg-charcoal)] text-[var(--ink-on-dark)] relative border-b border-[var(--rule-dark)]"
    >
      <div className="editorial-container max-w-4xl">
        {/* Đường kẻ dọc mảnh màu đồng cao 48px */}
        <div
          className="w-[1px] h-12 bg-[var(--accent-brass)] mb-8"
          aria-hidden="true"
        />

        <p className="meta-label text-[var(--accent-brass)] mb-6">
          {PROLOGUE_DATA.code}
        </p>

        {/* 5 câu dẫn văn học fade-in chậm rãi */}
        <div className="space-y-4 mb-12 max-w-2xl">
          {PROLOGUE_DATA.lines.map((line, index) => {
            const isShown = index < visibleLines;
            return (
              <p
                key={index}
                className={`font-prose text-base md:text-lg leading-relaxed text-[var(--ink-on-dark-muted)] m-0 transition-opacity duration-700 ${
                  isShown ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {line}
              </p>
            );
          })}
        </div>

        {/* Tiêu đề chính */}
        <div className="pt-6 border-t border-[var(--rule-dark)]">
          <h1 className="heading-display text-[var(--ink-on-dark)] m-0">
            {PROLOGUE_DATA.title}
          </h1>
          <p className="font-prose italic text-lg md:text-xl text-[var(--ink-on-dark-muted)] mt-4 mb-0 max-w-2xl">
            {PROLOGUE_DATA.subtitle}
          </p>
          <p className="meta-label text-[11px] text-[var(--ink-on-dark-muted)] mt-3 mb-0">
            {SITE_META.institution}
          </p>
        </div>

        {/* Hai nút hành động viền mảnh */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5">
          <button
            type="button"
            onClick={onStartWithAudio}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-[var(--accent-brass)] text-[var(--ink-on-dark)] hover:bg-[var(--accent-brass)] hover:text-[#141413] transition-colors ui-label tracking-wider uppercase text-xs cursor-pointer"
          >
            <Volume2 size={15} strokeWidth={1.25} />
            <span>{PROLOGUE_DATA.primaryCta}</span>
            <ArrowDown size={14} strokeWidth={1.25} />
          </button>

          <button
            type="button"
            onClick={onStartMuted}
            className="text-left font-ui text-xs text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)] underline underline-offset-4 transition-colors cursor-pointer"
          >
            {PROLOGUE_DATA.secondaryCta}
          </button>
        </div>

        <p className="meta-label text-[11px] text-[var(--ink-on-dark-muted)] mt-6 mb-0">
          {PROLOGUE_DATA.readingTimeEstimate}
        </p>
      </div>
    </section>
  );
};
