import React from 'react';

interface SubtitleBarProps {
  visible: boolean;
  text: string;
}

export const SubtitleBar: React.FC<SubtitleBarProps> = ({ visible, text }) => {
  if (!visible || !text.trim()) return null;

  return (
    <div
      className="no-print fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-2xl pointer-events-none"
      aria-live="polite"
    >
      <div className="bg-[#141413]/92 text-[#EAE6DF] border border-[rgba(197,155,95,0.4)] px-4 py-2.5 text-center">
        <p className="font-prose text-sm leading-relaxed m-0">{text}</p>
      </div>
    </div>
  );
};
