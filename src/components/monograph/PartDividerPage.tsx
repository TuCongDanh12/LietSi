import React from 'react';

interface PartDividerPageProps {
  code: string;
  title: string;
  subtitle: string;
  targetPages: number;
}

export const PartDividerPage: React.FC<PartDividerPageProps> = ({
  code,
  title,
  subtitle,
  targetPages,
}) => {
  return (
    <section className="monograph-sheet monograph-page-break flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-[#1A1918] pb-3">
        <span className="meta-label text-xs text-[#8B2626]">{code}</span>
        <span className="meta-label text-[10px] text-[#4A4742]">
          NGÂN SÁCH: {targetPages} TRANG A4
        </span>
      </div>

      <div className="my-16 max-w-xl">
        <div className="w-12 h-[2px] bg-[#C59B5F] mb-6" />
        <h2 className="font-display text-4xl font-normal leading-tight text-[#1A1918] m-0">
          {title}
        </h2>
        <p className="font-prose italic text-lg text-[#4A4742] mt-4 mb-0 leading-relaxed">
          {subtitle}
        </p>
      </div>

      <div className="border-t border-[rgba(26,25,24,0.2)] pt-3">
        <span className="meta-label text-[9px] text-[#767168]">
          NHỮNG DÒNG TÊN KHÔNG KHUẤT // HỒ SƠ LƯU TRỮ T07
        </span>
      </div>
    </section>
  );
};
