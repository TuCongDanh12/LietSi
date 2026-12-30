import React, { useCallback, useState } from 'react';
import { CHAPTER_1_HEADER, CHAPTER_1_PROFILES } from '../../content/chapter1Profiles';
import { ARCHIVAL_SOURCES } from '../../content/siteMeta';
import type { ArtifactItem } from '../../types/content';
import { SectionMarker } from '../shared/SectionMarker';
import { ArchivalMapSelector } from './ArchivalMapSelector';
import { DocumentInspector } from './DocumentInspector';
import { ProfileStoryColumn } from './ProfileStoryColumn';

export const Chapter1Section: React.FC = () => {
  const initialArtifact = CHAPTER_1_PROFILES[0]!.artifacts[0]!;
  const [activeArtifact, setActiveArtifact] =
    useState<ArtifactItem>(initialArtifact);
  const [activeProfileId, setActiveProfileId] = useState<string>(
    CHAPTER_1_PROFILES[0]!.id
  );

  const handleArtifactFocus = useCallback((artifact: ArtifactItem) => {
    setActiveArtifact(artifact);
    const owner = CHAPTER_1_PROFILES.find((p) =>
      p.artifacts.some((a) => a.id === artifact.id)
    );
    if (owner) setActiveProfileId(owner.id);
  }, []);

  const handleSelectProfile = useCallback((profileId: string) => {
    setActiveProfileId(profileId);
    const owner = CHAPTER_1_PROFILES.find((p) => p.id === profileId);
    if (owner?.artifacts[0]) {
      setActiveArtifact(owner.artifacts[0]);
    }
  }, []);

  const activeSourceCode =
    ARCHIVAL_SOURCES.find((s) => s.id === activeArtifact.sourceId)?.archiveCode ??
    'TL-CAND';

  return (
    <section
      id="chapter-1"
      data-theme="paper"
      data-theme-target="paper"
      data-ambient="ch1"
      className="py-20 md:py-28 bg-[var(--bg-paper)] text-[var(--ink-primary)] border-b border-[var(--rule-paper)]"
    >
      <div className="editorial-container">
        <SectionMarker
          code={CHAPTER_1_HEADER.code}
          title={CHAPTER_1_HEADER.title}
          subtitle={CHAPTER_1_HEADER.subtitle}
          accent="vermilion"
        />

        <ArchivalMapSelector
          activeProfileId={activeProfileId}
          onSelectProfile={handleSelectProfile}
        />

        {/* Bố cục Desktop Split Editorial 2 cột (52% / 48%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Cột trái: Văn bản ký sự 03 hồ sơ */}
          <div className="lg:col-span-7">
            {CHAPTER_1_PROFILES.map((profile, idx) => {
              const profileSources = ARCHIVAL_SOURCES.filter((s) =>
                profile.sourceIds.includes(s.id)
              );
              return (
                <ProfileStoryColumn
                  key={profile.id}
                  profile={profile}
                  sectionAnchorId={`chapter-1-profile-${idx + 1}`}
                  sources={profileSources}
                  onArtifactFocus={handleArtifactFocus}
                />
              );
            })}
          </div>

          {/* Cột phải: Trình soi hiện vật dính (sticky) trên Desktop */}
          <aside className="hidden lg:block lg:col-span-5 lg:sticky lg:top-[72px]">
            <div className="mb-2 flex items-center justify-between">
              <span className="meta-label text-[11px] text-[var(--ink-muted)]">
                TRÌNH SOI TƯ LIỆU ĐỒNG BỘ
              </span>
              <span className="meta-label text-[11px] text-[var(--accent-vermilion)]">
                {activeSourceCode}
              </span>
            </div>
            <DocumentInspector
              artifact={activeArtifact}
              archiveCode={activeSourceCode}
            />
          </aside>
        </div>
      </div>
    </section>
  );
};
