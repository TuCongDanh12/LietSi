import React from 'react';

interface EditorialTextProps {
  text: string;
  className?: string;
}

const PLACEHOLDER_PATTERN =
  /\[(TRA CỨU|CẬP NHẬT|Điền|Chú thích|BỔ SUNG|ĐIỀN)[^\]]*\]/;

/**
 * Hiển thị văn bản ký sự; trong chế độ phát triển (dev mode), tự động đánh dấu
 * các nhãn [TRA CỨU CHÍNH THỐNG: ...] bằng kiểu chữ Monospace viền nét đứt màu --accent-vermilion
 * để nhóm biên tập dễ rà soát trước khi nộp bài.
 */
export const EditorialText: React.FC<EditorialTextProps> = ({
  text,
  className = '',
}) => {
  const isDevPlaceholder =
    import.meta.env.DEV && PLACEHOLDER_PATTERN.test(text);

  if (isDevPlaceholder) {
    return (
      <span
        className={`editorial-pending-box inline-block font-mono-archival text-xs leading-relaxed px-2.5 py-1.5 border border-dashed border-[var(--accent-vermilion)] text-[var(--accent-vermilion)] bg-[#8B2626]/[0.05] ${className}`}
      >
        {text}
      </span>
    );
  }

  return <span className={className}>{text}</span>;
};
