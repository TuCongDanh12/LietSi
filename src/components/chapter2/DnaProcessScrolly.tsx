import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DNA_SECTION_META, DNA_STEPS } from '../../content/chapter2Campaign';

gsap.registerPlugin(ScrollTrigger);

export const DnaProcessScrolly: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const path = pathRef.current;
    const container = containerRef.current;
    if (!path || !container) return;

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = reduced ? '0' : `${length}`;

    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top 65%',
          end: 'bottom 70%',
          scrub: 0.6,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      id="chapter-2-dna"
      ref={containerRef}
      data-section-code="CHƯƠNG 02 // NHỊP 2.2"
      className="py-20 md:py-28 border-t border-[var(--rule-dark)]"
    >
      <div className="editorial-container">
        <div className="mb-12 max-w-2xl">
          <span className="meta-label text-[var(--accent-brass)]">
            NHỊP 2.2 // {DNA_SECTION_META.eyebrow}
          </span>
          <h3 className="heading-chapter text-[var(--ink-on-dark)] mt-3 mb-0">
            {DNA_SECTION_META.title}
          </h3>
          <p className="font-prose italic text-base text-[var(--ink-on-dark-muted)] mt-4 mb-0 pl-4 border-l-2 border-[var(--accent-brass)]">
            “{DNA_SECTION_META.bridgeQuote}”
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Trái: Sơ đồ vector SVG tối giản tự vẽ dần theo cuộn */}
          <div className="lg:col-span-5 lg:sticky lg:top-[84px] border border-[var(--rule-dark)] bg-[#1D1C1A] p-6">
            <p className="meta-label text-[11px] text-[var(--ink-on-dark-muted)] mb-4">
              SƠ ĐỒ CHUỖI ĐỊNH DANH SINH HỌC // T07
            </p>
            <svg
              viewBox="0 0 360 440"
              className="w-full h-auto"
              role="img"
              aria-label="Sơ đồ 4 bước đối sánh ADN"
            >
              {/* Lưới nền */}
              <g stroke="rgba(234,230,223,0.06)" strokeWidth="1">
                <line x1="60" y1="0" x2="60" y2="440" />
                <line x1="300" y1="0" x2="300" y2="440" />
                <line x1="0" y1="110" x2="360" y2="110" />
                <line x1="0" y1="220" x2="360" y2="220" />
                <line x1="0" y1="330" x2="360" y2="330" />
              </g>

              {/* Đường nối xoắn kép tối giản tự vẽ theo cuộn */}
              <path
                ref={pathRef}
                d="M 100 55 C 240 90, 240 130, 100 165 C 240 200, 240 240, 100 275 C 240 310, 240 350, 180 390"
                fill="none"
                stroke="#C59B5F"
                strokeWidth="1.75"
              />

              {/* 4 nút bước */}
              {[
                { y: 55, label: '01. THU MẪU' },
                { y: 165, label: '02. NGÂN HÀNG GEN' },
                { y: 275, label: '03. ĐỐI SÁNH DỮ LIỆU' },
                { y: 390, label: '04. XÁC ĐỊNH DANH TÍNH' },
              ].map((node, idx) => (
                <g key={node.label} transform={`translate(0, ${node.y})`}>
                  <circle
                    cx={idx === 3 ? 180 : 100}
                    cy={0}
                    r="6"
                    fill="#141413"
                    stroke="#C59B5F"
                    strokeWidth="1.5"
                  />
                  <text
                    x={idx === 3 ? 198 : 120}
                    y={4}
                    fill="#EAE6DF"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="11"
                    letterSpacing="1"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {/* Phải: 4 đoạn tường thuật song song Kỹ thuật & Nhân văn */}
          <div className="lg:col-span-7 space-y-6">
            {DNA_STEPS.map((step) => (
              <div
                key={step.id}
                className="border border-[var(--rule-dark)] bg-[#1D1C1A] p-6"
              >
                <div className="meta-label text-[var(--accent-brass)] mb-2">
                  BƯỚC 0{step.stepIndex}
                </div>
                <h4 className="heading-section text-xl text-[var(--ink-on-dark)] mt-0 mb-4">
                  {step.title}
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[var(--rule-dark)]">
                  <div>
                    <div className="meta-label text-[10px] text-[var(--ink-on-dark-muted)] mb-1.5">
                      GÓC NHÌN KỸ THUẬT
                    </div>
                    <p className="font-mono-archival text-xs leading-relaxed text-[var(--ink-on-dark-muted)] m-0">
                      {step.technicalSummary}
                    </p>
                  </div>
                  <div>
                    <div className="meta-label text-[10px] text-[var(--accent-brass)] mb-1.5">
                      GÓC NHÌN NHÂN VĂN
                    </div>
                    <p className="font-prose text-sm leading-relaxed text-[var(--ink-on-dark)] m-0">
                      {step.humanNarrative}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
