import React from 'react';
import type { ExtendedProfileDossier } from '../../types/monograph';
import { ALL_ARCHIVAL_SOURCES } from '../../content/sourcesRegistry';

interface ProfileDossierSpreadProps {
  profile: ExtendedProfileDossier;
  hidePendingMarkers: boolean;
}

export const ProfileDossierSpread: React.FC<ProfileDossierSpreadProps> = ({
  profile,
  hidePendingMarkers,
}) => {
  if (hidePendingMarkers && profile.verificationStatus === 'pending') {
    return null;
  }

  const sources = ALL_ARCHIVAL_SOURCES.filter((s) =>
    profile.sourceIds.includes(s.id)
  );

  return (
    <article className="monograph-sheet monograph-page-break">
      {/* Khối bìa hồ sơ chuẩn lưu trữ */}
      <div className="border border-[#1A1918] p-4 mb-5 monograph-avoid-break">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="meta-label text-[10px] text-[#8B2626]">
            {profile.indexLabel} // {profile.eraLabel}
          </span>
          <span className="meta-label text-[10px] text-[#4A4742]">
            {profile.verificationStatus === 'verified'
              ? 'ĐÃ XÁC THỰC'
              : 'CHỜ BỔ SUNG'}
          </span>
        </div>
        <h3 className="font-display text-2xl m-0">{profile.fullName}</h3>
        <div className="grid grid-cols-2 gap-2 mt-3 pt-2 border-t border-[rgba(26,25,24,0.2)] meta-label text-[9px] text-[#4A4742]">
          <div>NIÊN ĐẠI: {profile.lifespan}</div>
          <div>TỌA ĐỘ: {profile.coordinatesLabel}</div>
          <div>ĐƠN VỊ: {profile.unit}</div>
          <div>ĐỊA DANH: {profile.locationName}</div>
        </div>
      </div>

      <p className="italic pl-3 border-l-2 border-[#C59B5F] my-4">
        {profile.leadExcerpt}
      </p>

      {/* Bút ký */}
      <div className="space-y-3">
        {profile.paragraphs.map((p) => (
          <p key={p.id} className="m-0">
            {p.isPullQuote ? `“${p.text}”` : p.text}
          </p>
        ))}
      </div>

      {profile.witnessClip && (
        <div className="my-4 p-3 border border-[#1A1918] monograph-avoid-break">
          <p className="meta-label text-[9px] text-[#8B2626] m-0">
            TƯ LIỆU LỊCH SỬ // {profile.witnessClip.durationLabel}
          </p>
          <p className="italic my-1.5">{profile.witnessClip.transcript}</p>
          <p className="meta-label text-[8.5pt] text-[#4A4742] m-0">
            {profile.witnessClip.recordedContext}
          </p>
        </div>
      )}

      {/* Hiện vật kèm ảnh */}
      {profile.artifacts.length > 0 && (
        <div className="grid grid-cols-2 gap-4 mt-5">
          {profile.artifacts.map((art) => (
            <figure
              key={art.id}
              className="border border-[#1A1918] p-2.5 m-0 monograph-avoid-break"
            >
              {art.imageUrl && (
                <div className="h-44 bg-[#F4F1EA] border border-[rgba(26,25,24,0.2)] flex items-center justify-center overflow-hidden mb-2">
                  <img
                    src={art.imageUrl}
                    alt={art.title}
                    loading="eager"
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              )}
              <figcaption className="meta-label text-[8.5pt] text-[#4A4742]">
                <strong>{art.title}</strong> ({art.dateLabel}) — {art.caption}
              </figcaption>
              {art.transcript && (
                <p className="meta-label text-[8pt] mt-1.5 pt-1.5 border-t border-[rgba(26,25,24,0.2)] whitespace-pre-line mb-0">
                  {art.transcript}
                </p>
              )}
            </figure>
          ))}
        </div>
      )}

      {/* Phiếu kiểm chứng nguồn gốc */}
      {sources.length > 0 && (
        <div className="mt-5 pt-3 border-t border-[#1A1918] monograph-avoid-break">
          <p className="meta-label text-[9px] text-[#8B2626] m-0 mb-1">
            PHIẾU KIỂM CHỨNG NGUỒN GỐC
          </p>
          {sources.map((s) => (
            <p key={s.id} className="meta-label text-[8pt] text-[#4A4742] m-0">
              [{s.archiveCode}] {s.title} — {s.authorOrAgency} ({s.publisher})
            </p>
          ))}
        </div>
      )}
    </article>
  );
};
