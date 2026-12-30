import React, { useEffect, useState } from 'react';

interface ArchivalSpotlightProps {
  active: boolean;
  imageUrl?: string;
  onExit: () => void;
  children: React.ReactNode;
}

/**
 * Đèn bàn lưu trữ (Desk Lamp Spotlight):
 * Làm dịu tối vùng xung quanh và tạo quầng sáng tròn bán kính 130px bám sát con trỏ
 * với độ phóng đại mượt 1.65x bên trong tâm quầng sáng.
 */
export const ArchivalSpotlight: React.FC<ArchivalSpotlightProps> = ({
  active,
  imageUrl,
  onExit,
  children,
}) => {
  const [pos, setPos] = useState({ x: 50, y: 50, inside: false });

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onExit();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, onExit]);

  const updatePointer = (clientX: number, clientY: number, rect: DOMRect) => {
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    setPos({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
      inside: true,
    });
  };

  return (
    <div
      className={`relative overflow-hidden ${active ? 'cursor-crosshair' : ''}`}
      onMouseMove={(e) => {
        if (active) updatePointer(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
      }}
      onTouchMove={(e) => {
        if (active && e.touches[0]) {
          updatePointer(
            e.touches[0].clientX,
            e.touches[0].clientY,
            e.currentTarget.getBoundingClientRect()
          );
        }
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, inside: false }))}
    >
      {children}

      {active && (
        <>
          {/* Lớp phủ làm dịu tối xung quanh với quầng sáng tròn 130px */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-200 z-10"
            style={{
              background: pos.inside
                ? `radial-gradient(circle 130px at ${pos.x}% ${pos.y}%, rgba(255, 240, 210, 0.08) 0%, rgba(20, 20, 19, 0.58) 100%)`
                : 'rgba(20, 20, 19, 0.45)',
            }}
          />

          {/* Tâm quầng sáng phóng đại 1.65x */}
          {pos.inside && imageUrl && (
            <div
              className="pointer-events-none absolute w-[220px] h-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent-brass)] overflow-hidden z-20"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                boxShadow: '0 0 28px rgba(197, 155, 95, 0.25)',
              }}
            >
              <div
                className="w-full h-full bg-no-repeat bg-[#ECE7DC]"
                style={{
                  backgroundImage: `url(${imageUrl})`,
                  backgroundSize: '165%',
                  backgroundPosition: `${pos.x}% ${pos.y}%`,
                }}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};
