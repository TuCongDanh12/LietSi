import React, { useState } from 'react';
import { Crosshair } from 'lucide-react';
import { CHAPTER_1_PROFILES } from '../../content/chapter1Profiles';
import { scrollController } from '../../engine/scrollController';

interface MapPin {
  profileId: string;
  anchorId: string;
  indexLabel: string;
  shortName: string;
  location: string;
  coords: string;
  era: string;
  svgX: number;
  svgY: number;
}

const MAP_PINS: MapPin[] = [
  {
    profileId: 'profile-3',
    anchorId: 'chapter-1-profile-3',
    indexLabel: 'HỒ SƠ 03',
    shortName: 'Khởi nguồn 27/7/1947 & Dấu ấn người trở về',
    location: 'Đại Từ, Thái Nguyên',
    coords: "21°38'B — 105°38'Đ",
    era: '27/07/1947 – 27/07/2027',
    svgX: 205,
    svgY: 78,
  },
  {
    profileId: 'profile-2',
    anchorId: 'chapter-1-profile-2',
    indexLabel: 'HỒ SƠ 02',
    shortName: 'Đặng Anh Quân • Đỗ Đức Việt • Nguyễn Đình Phúc',
    location: 'Cầu Giấy, Hà Nội',
    coords: "21°02'B — 105°48'Đ",
    era: '01/08/2022',
    svgX: 214,
    svgY: 102,
  },
  {
    profileId: 'profile-1',
    anchorId: 'chapter-1-profile-1',
    indexLabel: 'HỒ SƠ 01',
    shortName: 'Anh hùng Liệt sĩ Võ Thị Sáu',
    location: 'Đất Đỏ / Côn Đảo',
    coords: "08°41'B — 106°36'Đ",
    era: '1933 – 23/01/1952',
    svgX: 224,
    svgY: 404,
  },
];

interface ArchivalMapSelectorProps {
  activeProfileId: string;
  onSelectProfile: (profileId: string, anchorId: string) => void;
}

export const ArchivalMapSelector: React.FC<ArchivalMapSelectorProps> = ({
  activeProfileId,
  onSelectProfile,
}) => {
  const [hoveredPin, setHoveredPin] = useState<MapPin | null>(null);
  const [zoomedPin, setZoomedPin] = useState<MapPin | null>(null);

  const handlePinClick = (pin: MapPin) => {
    setZoomedPin(pin);
    onSelectProfile(pin.profileId, pin.anchorId);
    scrollController.scrollToSection(pin.anchorId);
  };

  // Tính viewBox zoom mượt 1.35x quanh tọa độ được chọn
  const viewBox = zoomedPin
    ? `${Math.max(0, Math.min(130, zoomedPin.svgX - 185))} ${Math.max(
        0,
        Math.min(140, zoomedPin.svgY - 170)
      )} 370 355`
    : '0 0 500 480';

  return (
    <div className="mb-14">
      {/* Thanh tab hồ sơ dạng thẻ kẹp giấy (Archival Folder Tabs) */}
      <div
        className="flex flex-wrap items-end border-b border-[var(--rule-paper)]"
        role="tablist"
        aria-label="Chọn nhanh hồ sơ lịch sử"
      >
        {CHAPTER_1_PROFILES.map((profile, idx) => {
          const isSelected = activeProfileId === profile.id;
          const anchorId = `chapter-1-profile-${idx + 1}`;
          return (
            <button
              key={profile.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                const pin = MAP_PINS.find((p) => p.profileId === profile.id);
                if (pin) setZoomedPin(pin);
                onSelectProfile(profile.id, anchorId);
                scrollController.scrollToSection(anchorId);
              }}
              className={`px-4 py-2.5 border-t border-l border-r border-[var(--rule-paper)] -mb-[1px] text-left transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[var(--bg-paper-elevated)] border-b-[var(--bg-paper-elevated)] text-[var(--ink-primary)]'
                  : 'bg-[var(--bg-paper)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <span className="meta-label text-[10px] text-[var(--accent-vermilion)] block">
                {profile.indexLabel}
              </span>
              <span className="font-display text-sm block mt-0.5">
                {profile.fullName}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bàn lưu trữ không gian: Bản đồ SVG Việt Nam offline + 3 tọa độ */}
      <div className="border-x border-b border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)] p-5 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center min-h-[460px]">
        <div className="lg:col-span-6 relative flex justify-center">
          <svg
            viewBox={viewBox}
            className="w-full max-w-[440px] h-[380px] md:h-[420px] border border-[var(--rule-paper)] bg-[var(--bg-paper)] transition-all duration-500"
            role="img"
            aria-label="Bản đồ 3 tọa độ lịch sử Việt Nam gồm đất liền, quần đảo Hoàng Sa và quần đảo Trường Sa"
          >
            {/* Lưới kinh vĩ độ */}
            <g stroke="rgba(26,25,24,0.08)" strokeWidth="0.75">
              <line x1="0" y1="120" x2="500" y2="120" />
              <line x1="0" y1="240" x2="500" y2="240" />
              <line x1="0" y1="360" x2="500" y2="360" />
              <line x1="125" y1="0" x2="125" y2="480" />
              <line x1="250" y1="0" x2="250" y2="480" />
              <line x1="375" y1="0" x2="375" y2="480" />
            </g>

            {/* Đường nét mảnh dải đất liền Việt Nam (vector tối giản nội bộ) */}
            <path
              d="M170 42 L205 38 L235 55 L258 76 L248 96 L225 112 L212 136 L204 168 L224 198 L252 225 L268 260 L276 298 L266 336 L242 364 L214 382 L182 394 L164 415 L154 402 L162 375 L186 355 L212 332 L226 300 L224 264 L208 232 L184 195 L176 154 L182 122 L165 92 L154 68 Z"
              fill="rgba(197,155,95,0.12)"
              stroke="#4A4742"
              strokeWidth="1.25"
            />

            {/* Quần đảo Hoàng Sa */}
            <g transform="translate(345, 206)">
              <circle cx="0" cy="0" r="1.8" fill="#4A4742" />
              <circle cx="8" cy="-4" r="1.5" fill="#4A4742" />
              <circle cx="12" cy="5" r="1.6" fill="#4A4742" />
              <circle cx="4" cy="9" r="1.3" fill="#4A4742" />
              <text
                x="18"
                y="4"
                fill="#4A4742"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="9"
                letterSpacing="0.8"
              >
                QUẦN ĐẢO HOÀNG SA
              </text>
            </g>

            {/* Quần đảo Trường Sa */}
            <g transform="translate(362, 358)">
              <circle cx="0" cy="0" r="1.8" fill="#4A4742" />
              <circle cx="10" cy="-6" r="1.5" fill="#4A4742" />
              <circle cx="16" cy="4" r="1.6" fill="#4A4742" />
              <circle cx="6" cy="11" r="1.4" fill="#4A4742" />
              <circle cx="-6" cy="8" r="1.3" fill="#4A4742" />
              <text
                x="22"
                y="4"
                fill="#4A4742"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="9"
                letterSpacing="0.8"
              >
                QUẦN ĐẢO TRƯỜNG SA
              </text>
            </g>

            {/* Đảo Côn Đảo */}
            <circle cx="224" cy="404" r="2.2" fill="#4A4742" />

            {/* 3 Tọa độ lịch sử */}
            {MAP_PINS.map((pin) => {
              const isActive =
                activeProfileId === pin.profileId ||
                hoveredPin?.profileId === pin.profileId;
              return (
                <g
                  key={pin.profileId}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredPin(pin)}
                  onMouseLeave={() => setHoveredPin(null)}
                  onClick={() => handlePinClick(pin)}
                >
                  <circle
                    cx={pin.svgX}
                    cy={pin.svgY}
                    r={isActive ? 14 : 10}
                    fill="none"
                    stroke="#8B2626"
                    strokeWidth="1"
                    opacity={isActive ? 0.9 : 0.45}
                  />
                  <line
                    x1={pin.svgX - 16}
                    y1={pin.svgY}
                    x2={pin.svgX + 16}
                    y2={pin.svgY}
                    stroke="#8B2626"
                    strokeWidth="0.9"
                  />
                  <line
                    x1={pin.svgX}
                    y1={pin.svgY - 16}
                    x2={pin.svgX}
                    y2={pin.svgY + 16}
                    stroke="#8B2626"
                    strokeWidth="0.9"
                  />
                  <circle cx={pin.svgX} cy={pin.svgY} r="3.5" fill="#8B2626" />
                  <text
                    x={pin.svgX + 18}
                    y={pin.svgY + 3}
                    fill="#1A1918"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="10"
                    fontWeight={isActive ? '600' : '400'}
                  >
                    {pin.indexLabel}
                  </text>
                </g>
              );
            })}
          </svg>

          {zoomedPin && (
            <button
              type="button"
              onClick={() => setZoomedPin(null)}
              className="absolute bottom-3 left-3 px-2.5 py-1 border border-[var(--rule-paper)] bg-[var(--bg-paper)] meta-label text-[10px] text-[var(--ink-primary)] hover:border-[var(--accent-vermilion)] cursor-pointer"
            >
              Đặt lại toàn cảnh bản đồ
            </button>
          )}
        </div>

        {/* Cột phải: Danh sách 3 tọa độ & thẻ xem nhanh */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2 meta-label text-[11px] text-[var(--accent-vermilion)]">
            <Crosshair size={14} strokeWidth={1.25} />
            <span>BÀN LƯU TRỮ KHÔNG GIAN // 03 TỌA ĐỘ LỊCH SỬ</span>
          </div>
          <p className="font-prose text-sm text-[var(--ink-secondary)] m-0">
            Chọn trực tiếp một tọa độ trên bản đồ hoặc thẻ bên dưới để phóng tới hồ sơ nhân vật và hệ thống hiện vật tương ứng.
          </p>

          <div className="space-y-2.5">
            {MAP_PINS.map((pin) => {
              const isSelected = activeProfileId === pin.profileId;
              return (
                <button
                  key={pin.profileId}
                  type="button"
                  onMouseEnter={() => setHoveredPin(pin)}
                  onMouseLeave={() => setHoveredPin(null)}
                  onClick={() => handlePinClick(pin)}
                  className={`w-full text-left p-3.5 border transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[var(--accent-vermilion)] bg-[var(--bg-paper)]'
                      : 'border-[var(--rule-paper)] bg-[var(--bg-paper)]/60 hover:border-[var(--ink-primary)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="meta-label text-[10px] text-[var(--accent-vermilion)]">
                      {pin.indexLabel} // {pin.era}
                    </span>
                    <span className="meta-label text-[10px] text-[var(--ink-muted)]">
                      {pin.coords}
                    </span>
                  </div>
                  <div className="font-display text-base text-[var(--ink-primary)] mt-1">
                    {pin.shortName}
                  </div>
                  <div className="font-ui text-xs text-[var(--ink-secondary)] mt-0.5">
                    Địa danh: {pin.location}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
