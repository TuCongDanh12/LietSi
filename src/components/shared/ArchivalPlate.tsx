import React, { useState } from 'react';

interface ArchivalPlateProps {
  imageUrl?: string;
  title: string;
  archiveCode?: string;
  aspectRatio?: '4/3' | '3/4' | '16/9';
  variant?: 'paper' | 'dark' | 'restoration-before' | 'restoration-after';
  className?: string;
  imgClassName?: string;
  imgStyle?: React.CSSProperties;
}

const ASPECT_CLASS: Record<'4/3' | '3/4' | '16/9', string> = {
  '4/3': 'aspect-[4/3]',
  '3/4': 'aspect-[3/4]',
  '16/9': 'aspect-[16/9]',
};

/**
 * Hiển thị ảnh tư liệu thật (object-contain trên nền giấy lưu trữ để không cắt mất khuôn mặt)
 * hoặc khung ảnh giữ chỗ SVG phong cách bản in bảo tàng khi chưa có ảnh thật.
 */
export const ArchivalPlate: React.FC<ArchivalPlateProps> = ({
  imageUrl,
  title,
  archiveCode = 'TL-LUU-TRU',
  aspectRatio = '4/3',
  variant = 'paper',
  className = '',
  imgClassName = '',
  imgStyle,
}) => {
  const [imgError, setImgError] = useState(false);

  const showRealImage = Boolean(imageUrl) && !imgError;

  if (showRealImage) {
    const bgSurface =
      variant === 'dark' ||
      variant === 'restoration-before' ||
      variant === 'restoration-after'
        ? 'bg-[#1D1C1A]'
        : 'bg-[var(--bg-paper-elevated)]';

    return (
      <div
        className={`relative w-full overflow-hidden border border-[var(--surface-rule)] ${bgSurface} ${ASPECT_CLASS[aspectRatio]} ${className}`}
      >
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          onError={() => setImgError(true)}
          style={imgStyle}
          className={`h-full w-full object-contain block ${imgClassName}`}
        />
        {archiveCode && (
          <div className="pointer-events-none absolute top-2.5 right-2.5 max-w-[calc(100%-24px)] truncate px-2 py-0.5 border border-[var(--accent-vermilion)] bg-[var(--bg-paper)]/90 text-[var(--accent-vermilion)] meta-label text-[10px]">
            {archiveCode}
          </div>
        )}
      </div>
    );
  }

  const isDark =
    variant === 'dark' ||
    variant === 'restoration-before' ||
    variant === 'restoration-after';
  const bg = isDark ? '#1A1918' : '#EAE4D7';
  const fg = isDark ? '#EAE6DF' : '#1A1918';
  const muted = isDark ? '#9E988E' : '#6A655C';
  const gridStroke = isDark ? 'rgba(234,230,223,0.08)' : 'rgba(26,25,24,0.08)';
  const frameStroke = isDark ? 'rgba(197,155,95,0.45)' : 'rgba(26,25,24,0.28)';

  return (
    <div
      className={`relative w-full overflow-hidden border border-[var(--surface-rule)] select-none ${ASPECT_CLASS[aspectRatio]} ${className}`}
      role="img"
      aria-label={`Khung tư liệu lưu trữ: ${title}`}
    >
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full block"
      >
        <rect width="800" height="600" fill={bg} />

        {/* Lưới tọa độ bảo tàng */}
        <g stroke={gridStroke} strokeWidth="1">
          <line x1="0" y1="150" x2="800" y2="150" />
          <line x1="0" y1="300" x2="800" y2="300" />
          <line x1="0" y1="450" x2="800" y2="450" />
          <line x1="200" y1="0" x2="200" y2="600" />
          <line x1="400" y1="0" x2="400" y2="600" />
          <line x1="600" y1="0" x2="600" y2="600" />
        </g>

        <line
          x1="36"
          y1="36"
          x2="764"
          y2="564"
          stroke={gridStroke}
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <line
          x1="764"
          y1="36"
          x2="36"
          y2="564"
          stroke={gridStroke}
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        <rect
          x="28"
          y="28"
          width="744"
          height="544"
          fill="none"
          stroke={frameStroke}
          strokeWidth="1.2"
        />
        <rect
          x="38"
          y="38"
          width="724"
          height="524"
          fill="none"
          stroke={gridStroke}
          strokeWidth="1"
        />

        <g stroke={fg} strokeWidth="1.2" opacity="0.55">
          <path d="M18 44 L18 18 L44 18" fill="none" />
          <path d="M756 18 L782 18 L782 44" fill="none" />
          <path d="M18 556 L18 582 L44 582" fill="none" />
          <path d="M756 582 L782 582 L782 556" fill="none" />
        </g>

        {variant === 'restoration-before' && (
          <g opacity="0.45">
            <ellipse
              cx="400"
              cy="255"
              rx="78"
              ry="96"
              fill="none"
              stroke={muted}
              strokeWidth="1.4"
              strokeDasharray="3 4"
            />
            <path
              d="M295 455 Q400 370 505 455"
              fill="none"
              stroke={muted}
              strokeWidth="1.4"
              strokeDasharray="4 4"
            />
            <path
              d="M180 120 L260 290 L215 410"
              fill="none"
              stroke="#8B2626"
              strokeWidth="1.2"
              opacity="0.7"
            />
            <path
              d="M510 95 L470 240 L545 360"
              fill="none"
              stroke="#8B2626"
              strokeWidth="1"
              opacity="0.6"
            />
          </g>
        )}

        {variant === 'restoration-after' && (
          <g opacity="0.75">
            <ellipse
              cx="400"
              cy="255"
              rx="78"
              ry="96"
              fill="none"
              stroke="#C59B5F"
              strokeWidth="1.5"
            />
            <path
              d="M295 455 Q400 370 505 455"
              fill="none"
              stroke="#C59B5F"
              strokeWidth="1.5"
            />
            <circle
              cx="400"
              cy="255"
              r="130"
              fill="none"
              stroke="#C59B5F"
              strokeWidth="0.8"
              opacity="0.4"
            />
          </g>
        )}

        {/* Dấu triện lưu trữ góc trên phải — nằm gọn trong khung */}
        <g transform="translate(555, 58)">
          <rect
            x="0"
            y="0"
            width="185"
            height="32"
            fill="none"
            stroke="#8B2626"
            strokeWidth="1.2"
          />
          <text
            x="92.5"
            y="20"
            textAnchor="middle"
            fill="#8B2626"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
            letterSpacing="1.2"
          >
            {archiveCode.length > 16 ? archiveCode.slice(0, 16) : archiveCode}
          </text>
        </g>

        <g textAnchor="middle">
          <text
            x="400"
            y="286"
            fill={muted}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="12"
            letterSpacing="2.4"
          >
            BẢN IN GIỮ CHỖ TƯ LIỆU BẢO TÀNG
          </text>
          <text
            x="400"
            y="318"
            fill={fg}
            fontFamily="Newsreader, Georgia, serif"
            fontSize="21"
          >
            {title.length > 52 ? `${title.slice(0, 52)}...` : title}
          </text>
          <text
            x="400"
            y="352"
            fill={muted}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
            letterSpacing="1"
          >
            [CHƯA CÓ DỮ LIỆU XÁC THỰC — KHÔNG TỰ BỊA]
          </text>
        </g>

        <g transform="translate(56, 534)" stroke={muted} strokeWidth="1">
          <line x1="0" y1="0" x2="120" y2="0" />
          <line x1="0" y1="-5" x2="0" y2="5" />
          <line x1="60" y1="-3" x2="60" y2="3" />
          <line x1="120" y1="-5" x2="120" y2="5" />
        </g>
      </svg>
    </div>
  );
};
