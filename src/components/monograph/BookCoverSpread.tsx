import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { MONOGRAPH_FRONT_MATTER } from '../../content/monograph/frontMatter';
import { SITE_META } from '../../content/siteMeta';

export const BookCoverSpread: React.FC = () => {
  const [qrSvg, setQrSvg] = useState<string>('');

  useEffect(() => {
    let active = true;
    void QRCode.toString(MONOGRAPH_FRONT_MATTER.publicUrl, {
      type: 'svg',
      margin: 1,
      width: 112,
      color: { dark: '#1A1918', light: '#FFFFFF' },
    }).then((svg) => {
      if (active) setQrSvg(svg);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      {/* Trang 1: Bìa chính */}
      <section className="monograph-sheet flex flex-col justify-between border border-[#1A1918]">
        <div>
          <p className="meta-label text-xs text-[#8B2626] m-0">
            {MONOGRAPH_FRONT_MATTER.institution}
          </p>
          <p className="meta-label text-[10px] text-[#4A4742] mt-1.5 mb-0">
            {MONOGRAPH_FRONT_MATTER.planReference}
          </p>
          <div className="w-16 h-[2px] bg-[#C59B5F] mt-4" />
        </div>

        <div className="my-12">
          <p className="meta-label text-xs text-[#4A4742] mb-3">
            CHUYÊN KHẢO TƯ LIỆU &amp; KÝ SỰ ĐA PHƯƠNG TIỆN
          </p>
          <h1 className="font-display text-5xl font-normal tracking-tight text-[#1A1918] m-0 leading-tight">
            {MONOGRAPH_FRONT_MATTER.title}
          </h1>
          <p className="font-prose italic text-xl text-[#4A4742] mt-4 mb-0">
            {MONOGRAPH_FRONT_MATTER.subtitle}
          </p>
          <p className="font-prose text-sm text-[#4A4742] mt-6 max-w-lg leading-relaxed">
            {MONOGRAPH_FRONT_MATTER.occasion}
          </p>
        </div>

        <div className="pt-4 border-t border-[#1A1918] flex items-end justify-between gap-4">
          <div>
            <p className="meta-label text-[11px] text-[#8B2626] m-0">
              {MONOGRAPH_FRONT_MATTER.anniversaryRange}
            </p>
            <p className="meta-label text-[10px] text-[#4A4742] mt-1 mb-0">
              ẤN PHẨM ĐÓNG QUYỂN SONG HÀNH BẢN WEB &amp; OFFLINE USB
            </p>
          </div>
          <span className="meta-label text-[10px] text-[#4A4742]">T07 // 2026</span>
        </div>
      </section>

      {/* Trang 2: Phụ bìa & QR truy cập sinh cục bộ */}
      <section className="monograph-sheet monograph-page-break flex flex-col justify-between">
        <div>
          <p className="meta-label text-[10px] text-[#8B2626] m-0">
            TRANG PHỤ BÌA &amp; THÔNG TIN XUẤT BẢN
          </p>
          <h2 className="font-display text-2xl mt-2 mb-4">
            {MONOGRAPH_FRONT_MATTER.title}
          </h2>
          <p className="text-sm text-[#4A4742] mb-4">
            {MONOGRAPH_FRONT_MATTER.disclaimer}
          </p>

          <div className="border border-[#1A1918] p-4 bg-[#FAF8F3] my-6">
            <p className="meta-label text-[10px] text-[#8B2626] mt-0 mb-2">
              HƯỚNG DẪN MỞ BẢN OFFLINE USB (3 BƯỚC)
            </p>
            <ol className="pl-5 m-0 space-y-1 text-sm">
              {MONOGRAPH_FRONT_MATTER.usbLaunchSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="border-t border-[#1A1918] pt-5 flex items-center justify-between gap-6">
          <div>
            <p className="meta-label text-[10px] text-[#4A4742] m-0">
              NHÓM TÁC GIẢ THỰC HIỆN (TỐI ĐA 05 THÀNH VIÊN)
            </p>
            <ul className="pl-4 mt-2 mb-0 space-y-1 text-xs">
              {SITE_META.authors.map((a, idx) => (
                <li key={idx}>
                  <strong>{a.name}</strong> — {a.role}
                </li>
              ))}
            </ul>
            <p className="meta-label text-[9px] text-[#767168] mt-3 mb-0">
              TRUY CẬP BẢN WEB: {MONOGRAPH_FRONT_MATTER.publicUrl}
            </p>
          </div>

          <div className="shrink-0 text-center">
            <div
              className="w-28 h-28 border border-[#1A1918] p-1 bg-white"
              dangerouslySetInnerHTML={{ __html: qrSvg }}
              aria-label="Mã QR truy cập phiên bản web trực tuyến"
            />
            <span className="meta-label text-[8pt] block mt-1">
              QUÉT MÃ QR XEM BẢN WEB
            </span>
          </div>
        </div>
      </section>
    </>
  );
};
