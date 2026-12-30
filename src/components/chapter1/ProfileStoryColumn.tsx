import React, { useEffect, useState } from 'react';
import { Play, Square, Maximize2, X } from 'lucide-react';
import type { ArchivalSource, ArtifactItem, HistoricalProfile } from '../../types/content';
import { audioManager } from '../../engine/audioManager';
import { CitationDrawer } from '../shared/CitationDrawer';
import { EditorialText } from '../shared/EditorialText';
import { InlineCitationBadge } from '../shared/InlineCitationBadge';
import { DocumentInspector } from './DocumentInspector';
import { WitnessAudioCard } from './WitnessAudioCard';

interface ProfileStoryColumnProps {
  profile: HistoricalProfile;
  sectionAnchorId: string;
  sources: ArchivalSource[];
  onArtifactFocus: (artifact: ArtifactItem) => void;
}

export const ProfileStoryColumn: React.FC<ProfileStoryColumnProps> = ({
  profile,
  sectionAnchorId,
  sources,
  onArtifactFocus,
}) => {
  const [isVoicePlaying, setIsVoicePlaying] = useState(false);
  const [activeParagraphId, setActiveParagraphId] = useState<string | null>(null);
  const [mobileModalArtifact, setMobileModalArtifact] =
    useState<ArtifactItem | null>(null);

  const voiceId = `voice-${profile.id}`;

  useEffect(() => {
    const unsub = audioManager.subscribe((snap) => {
      if (snap.activeVoiceId !== voiceId) {
        setIsVoicePlaying(false);
        setActiveParagraphId(null);
      }
    });
    return unsub;
  }, [voiceId]);

  // Theo dõi đoạn văn vào vùng trung tâm viewport để đồng bộ DocumentInspector
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(
      `[data-profile-id="${profile.id}"][data-linked-artifact]`
    );
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const artId = entry.target.getAttribute('data-linked-artifact');
            const found = profile.artifacts.find((a) => a.id === artId);
            if (found) {
              onArtifactFocus(found);
            }
          }
        }
      },
      { threshold: 0.55 }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [profile.id, profile.artifacts, onArtifactFocus]);

  const handleToggleVoice = () => {
    if (isVoicePlaying) {
      audioManager.stopVoice();
      setIsVoicePlaying(false);
      setActiveParagraphId(null);
      return;
    }

    const firstPara = profile.paragraphs[0];
    setIsVoicePlaying(true);
    setActiveParagraphId(firstPara?.id ?? null);
    audioManager.playVoice(
      voiceId,
      profile.voiceoverUrl,
      firstPara?.text ?? profile.leadExcerpt,
      () => {
        setIsVoicePlaying(false);
        setActiveParagraphId(null);
      }
    );
  };

  return (
    <article
      id={sectionAnchorId}
      data-section-code={`CHƯƠNG 01 // ${profile.indexLabel}`}
      data-theme-target="paper"
      className="pb-16 mb-16 border-b border-[var(--surface-rule)] last:border-b-0 last:mb-0"
    >
      {/* Bìa hồ sơ lưu trữ */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="meta-label text-[var(--accent-vermilion)]">
            {profile.indexLabel} // {profile.eraLabel}
          </span>
          <button
            type="button"
            onClick={handleToggleVoice}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--surface-rule)] bg-[var(--surface-elevated)] hover:border-[var(--accent-vermilion)] ui-label text-xs cursor-pointer transition-colors"
          >
            {isVoicePlaying ? (
              <>
                <Square size={12} strokeWidth={1.5} className="text-[var(--accent-vermilion)]" />
                <span>Dừng giọng đọc</span>
              </>
            ) : (
              <>
                <Play size={12} strokeWidth={1.5} />
                <span>Nghe đọc hồ sơ</span>
              </>
            )}
          </button>
        </div>

        <h3 className="heading-section text-[var(--surface-ink)] m-0">
          {profile.fullName}
        </h3>

        {/* Bảng metadata kẻ mảnh */}
        <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[var(--surface-rule)]">
          <div className="p-3 border-r border-b border-[var(--surface-rule)]">
            <dt className="meta-label text-[11px] text-[var(--surface-ink-secondary)]">
              NIÊN ĐẠI
            </dt>
            <dd className="font-ui text-xs text-[var(--surface-ink)] m-0 mt-1">
              {profile.lifespan}
            </dd>
          </div>
          <div className="p-3 border-r border-b border-[var(--surface-rule)]">
            <dt className="meta-label text-[11px] text-[var(--surface-ink-secondary)]">
              ĐƠN VỊ
            </dt>
            <dd className="font-ui text-xs text-[var(--surface-ink)] m-0 mt-1">
              {profile.unit}
            </dd>
          </div>
          <div className="p-3 border-r border-b border-[var(--surface-rule)]">
            <dt className="meta-label text-[11px] text-[var(--surface-ink-secondary)]">
              ĐỊA DANH
            </dt>
            <dd className="font-ui text-xs text-[var(--surface-ink)] m-0 mt-1">
              {profile.locationName}
            </dd>
          </div>
          <div className="p-3 border-r border-b border-[var(--surface-rule)]">
            <dt className="meta-label text-[11px] text-[var(--surface-ink-secondary)]">
              TỌA ĐỘ
            </dt>
            <dd className="font-mono-archival text-xs text-[var(--surface-ink)] m-0 mt-1">
              {profile.coordinatesLabel}
            </dd>
          </div>
        </dl>
      </div>

      {/* Lời dẫn */}
      <p className="font-prose italic text-lg text-[var(--surface-ink-secondary)] mb-6 pl-4 border-l-2 border-[var(--accent-brass)]">
        {profile.leadExcerpt}
      </p>

      {/* Các đoạn ký sự */}
      <div className="space-y-6">
        {profile.paragraphs.map((para, idx) => {
          const isHighlighted =
            isVoicePlaying && activeParagraphId === para.id;
          const isDimmed = isVoicePlaying && activeParagraphId !== para.id;
          const linkedArt = profile.artifacts.find(
            (a) => a.id === para.linkedArtifactId
          );

          return (
            <div
              key={para.id}
              data-profile-id={profile.id}
              data-linked-artifact={para.linkedArtifactId ?? undefined}
              onClick={() => {
                if (isVoicePlaying) {
                  setActiveParagraphId(para.id);
                  audioManager.setSubtitleText(para.text);
                }
              }}
              className={`transition-opacity duration-300 ${
                isHighlighted
                  ? 'pl-4 border-l-2 border-[var(--accent-vermilion)] opacity-100'
                  : isDimmed
                    ? 'opacity-65'
                    : 'opacity-100'
              }`}
            >
              {para.isPullQuote ? (
                <blockquote className="my-6 py-4 px-5 border-y border-[var(--surface-rule)] bg-[var(--surface-elevated)] font-display italic text-xl leading-relaxed text-[var(--surface-ink)] m-0">
                  “<EditorialText text={para.text} />”
                </blockquote>
              ) : (
                <p
                  className={`prose-body text-[var(--surface-ink)] m-0 ${
                    idx === 0 ? 'prose-dropcap' : ''
                  }`}
                >
                  <EditorialText text={para.text} />
                  {para.citations?.map((c) => (
                    <InlineCitationBadge
                      key={c.sourceId}
                      sourceId={c.sourceId}
                      factChecked={c.quoteOrFactChecked}
                    />
                  ))}
                  {!para.citations && idx === profile.paragraphs.length - 1 && profile.sourceIds[0] && (
                    <InlineCitationBadge sourceId={profile.sourceIds[0]} />
                  )}
                </p>
              )}

              {/* Mobile: Chèn nút xem hiện vật liên quan ngay dưới đoạn văn */}
              {linkedArt && (
                <div className="mt-4 lg:hidden">
                  <button
                    type="button"
                    onClick={() => setMobileModalArtifact(linkedArt)}
                    className="inline-flex items-center gap-2 px-3 py-2 border border-[var(--surface-rule)] bg-[var(--surface-elevated)] ui-label text-xs text-[var(--surface-ink)] cursor-pointer"
                  >
                    <Maximize2 size={13} strokeWidth={1.25} />
                    <span>Phóng to & Đọc bản chép lại: {linkedArt.title}</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Hồ sơ 03: Thẻ ghi âm nhân chứng sống */}
      {profile.witnessClip && (
        <WitnessAudioCard
          id={`witness-${profile.id}`}
          durationLabel={profile.witnessClip.durationLabel}
          audioUrl={profile.witnessClip.audioUrl}
          transcript={profile.witnessClip.transcript}
          recordedContext={profile.witnessClip.recordedContext}
        />
      )}

      {/* Nguồn tư liệu & Đối chiếu lịch sử */}
      <CitationDrawer sources={sources} />

      {/* Modal xem hiện vật trên mobile */}
      {mobileModalArtifact && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 lg:hidden">
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[var(--bg-paper)] border border-[var(--rule-paper)] p-4">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileModalArtifact(null)}
                className="p-1.5 border border-[var(--rule-paper)] cursor-pointer"
                aria-label="Đóng hiện vật"
              >
                <X size={16} strokeWidth={1.25} />
              </button>
            </div>
            <DocumentInspector artifact={mobileModalArtifact} />
          </div>
        </div>
      )}
    </article>
  );
};
