import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Shield } from 'lucide-react';
import { MONOGRAPH_DATA, MONOGRAPH_PAGE_BUDGET } from '../content/monograph';
import { navigateToRoute } from '../hooks/useHashRoute';
import type { MonographPartId } from '../types/monograph';
import {
  VaultFilterBar,
  type VaultStatusFilter,
} from '../components/vault/VaultFilterBar';
import { ParallelLetterViewer } from '../components/vault/ParallelLetterViewer';
import { Timeline80Years } from '../components/vault/Timeline80Years';
import { FactCheckDossierView } from '../components/vault/FactCheckDossierView';
import { EditorialText } from '../components/shared/EditorialText';
import { InlineCitationBadge } from '../components/shared/InlineCitationBadge';
import { PoemPageSpread } from '../components/monograph/PoemPageSpread';
import { LiteraryStorySpread } from '../components/monograph/LiteraryStorySpread';

export const ArchiveVaultPage: React.FC = () => {
  const [selectedPart, setSelectedPart] = useState<MonographPartId | 'ALL'>(
    'ALL'
  );
  const [statusFilter, setStatusFilter] = useState<VaultStatusFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const q = searchQuery.trim().toLowerCase();

  const filteredLetters = useMemo(() => {
    const matchesSearch = (text: string) =>
      !q || text.toLowerCase().includes(q);
    const matchesStatus = (status: string) =>
      statusFilter === 'ALL' || status === statusFilter;
    return MONOGRAPH_DATA.part1.letters.filter(
      (l) =>
        matchesStatus(l.verificationStatus) &&
        matchesSearch(`${l.code} ${l.title} ${l.occasion}`)
    );
  }, [statusFilter, q]);

  const filteredProfiles = useMemo(() => {
    const matchesSearch = (text: string) =>
      !q || text.toLowerCase().includes(q);
    const matchesStatus = (status: string) =>
      statusFilter === 'ALL' || status === statusFilter;
    return MONOGRAPH_DATA.part2.profiles.filter(
      (p) =>
        matchesStatus(p.verificationStatus) &&
        matchesSearch(`${p.indexLabel} ${p.fullName} ${p.locationName} ${p.unit}`)
    );
  }, [statusFilter, q]);

  const filteredFactChecks = useMemo(() => {
    const matchesSearch = (text: string) =>
      !q || text.toLowerCase().includes(q);
    const matchesStatus = (status: string) =>
      statusFilter === 'ALL' || status === statusFilter;
    return MONOGRAPH_DATA.part5.factChecks.filter(
      (f) =>
        matchesStatus(f.verificationStatus) &&
        matchesSearch(`${f.caseCode} ${f.topic} ${f.verifiedEvidence}`)
    );
  }, [statusFilter, q]);

  const showPart = (id: MonographPartId) =>
    selectedPart === 'ALL' || selectedPart === id;

  return (
    <div
      data-theme="paper"
      className="min-h-screen bg-[var(--bg-paper)] text-[var(--ink-primary)]"
    >
      {/* Thanh đầu trang */}
      <header className="sticky top-0 z-40 h-12 border-b border-[var(--rule-paper)] bg-[var(--bg-paper)]">
        <div className="editorial-container h-full flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigateToRoute('/')}
            className="inline-flex items-center gap-2 ui-label text-xs uppercase tracking-wider text-[var(--ink-primary)] hover:text-[var(--accent-vermilion)] cursor-pointer"
          >
            <ArrowLeft size={15} strokeWidth={1.25} />
            <span>Về trục ký sự chính</span>
          </button>

          <span className="hidden sm:block meta-label text-[11px] text-[var(--accent-vermilion)]">
            KHO HỒ SƠ MỞ RỘNG // CHUYÊN KHẢO 6 PHẦN
          </span>

          <button
            type="button"
            onClick={() => navigateToRoute('/print-book')}
            className="inline-flex items-center gap-1.5 px-3 py-1 border border-[var(--ink-primary)] ui-label text-xs uppercase tracking-wider hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)] transition-colors cursor-pointer"
          >
            <BookOpen size={13} strokeWidth={1.25} />
            <span>Bản sách in A4</span>
          </button>
        </div>
      </header>

      <VaultFilterBar
        selectedPart={selectedPart}
        statusFilter={statusFilter}
        searchQuery={searchQuery}
        onPartChange={setSelectedPart}
        onStatusChange={setStatusFilter}
        onSearchChange={setSearchQuery}
      />

      <main className="editorial-container py-12 space-y-16">
        {/* Tổng quan cấu trúc chuyên khảo */}
        <section className="border border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)] p-6">
          <p className="meta-label text-[11px] text-[var(--accent-vermilion)] m-0">
            CẤU TRÚC CHUYÊN KHẢO 6 PHẦN
          </p>
          <h1 className="heading-chapter text-[var(--ink-primary)] mt-2 mb-4">
            Kho Hồ sơ Mở rộng — Những Dòng Tên Không Khuất
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {MONOGRAPH_PAGE_BUDGET.map((b) => (
              <div
                key={b.partId}
                className="p-3 border border-[var(--rule-paper)] bg-[var(--bg-paper)]"
              >
                <div className="meta-label text-[10px] text-[var(--accent-vermilion)]">
                  {b.partId}
                </div>
                <div className="font-ui text-xs text-[var(--ink-primary)] mt-1 leading-snug">
                  {b.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PHẦN I */}
        {showPart('PART_1') && (
          <section className="space-y-6">
            <header className="pb-4 border-b border-[var(--rule-paper)]">
              <span className="meta-label text-[var(--accent-vermilion)]">
                {MONOGRAPH_DATA.part1.meta.code}
              </span>
              <h2 className="heading-chapter mt-1 mb-2">
                {MONOGRAPH_DATA.part1.meta.title}
              </h2>
              <p className="prose-body text-sm text-[var(--ink-secondary)] m-0">
                {MONOGRAPH_DATA.part1.meta.subtitle}
              </p>
            </header>

            <ParallelLetterViewer letters={filteredLetters} />
            <Timeline80Years milestones={MONOGRAPH_DATA.part1.timeline} />
            <div className="space-y-6">
              {MONOGRAPH_DATA.part1.essays.map((essay) => (
                <LiteraryStorySpread key={essay.id} item={essay} />
              ))}
            </div>
          </section>
        )}

        {/* PHẦN II */}
        {showPart('PART_2') && (
          <section className="space-y-6">
            <header className="pb-4 border-b border-[var(--rule-paper)]">
              <span className="meta-label text-[var(--accent-vermilion)]">
                {MONOGRAPH_DATA.part2.meta.code}
              </span>
              <h2 className="heading-chapter mt-1 mb-2">
                {MONOGRAPH_DATA.part2.meta.title}
              </h2>
              <p className="prose-body text-sm text-[var(--ink-secondary)] m-0">
                {MONOGRAPH_DATA.part2.meta.subtitle}
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredProfiles.map((profile) => (
                <article
                  key={profile.id}
                  className="border border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="meta-label text-[10px] text-[var(--accent-vermilion)]">
                        {profile.indexLabel}
                      </span>
                      <span className="meta-label text-[10px] text-[var(--ink-muted)]">
                        {profile.verificationStatus === 'verified'
                          ? 'ĐÃ XÁC THỰC'
                          : 'CHỜ BỔ SUNG'}
                      </span>
                    </div>
                    <h3 className="font-display text-lg text-[var(--ink-primary)] m-0">
                      <EditorialText text={profile.fullName} />
                    </h3>
                    <p className="meta-label text-[10px] text-[var(--ink-muted)] mt-1 mb-3">
                      {profile.eraLabel} · {profile.locationName}
                    </p>
                    <p className="font-prose text-sm text-[var(--ink-secondary)] m-0">
                      <EditorialText text={profile.leadExcerpt} />
                      {profile.sourceIds[0] && (
                        <InlineCitationBadge sourceId={profile.sourceIds[0]} />
                      )}
                    </p>
                  </div>

                  {profile.featuredOnMainWeb && (
                    <div className="mt-4 pt-3 border-t border-[var(--rule-paper)]">
                      <button
                        type="button"
                        onClick={() =>
                          navigateToRoute(
                            '/',
                            profile.id === 'profile-1'
                              ? 'chapter-1-profile-1'
                              : profile.id === 'profile-2'
                                ? 'chapter-1-profile-2'
                                : 'chapter-1-profile-3'
                          )
                        }
                        className="ui-label text-xs text-[var(--accent-vermilion)] underline underline-offset-4 cursor-pointer"
                      >
                        Xem hồ sơ tương tác trên trục Web chính
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {MONOGRAPH_DATA.part2.poems.map((poem) => (
                <PoemPageSpread key={poem.id} poem={poem} />
              ))}
            </div>
          </section>
        )}

        {/* PHẦN III */}
        {showPart('PART_3') && (
          <section className="space-y-6">
            <header className="pb-4 border-b border-[var(--rule-paper)]">
              <span className="meta-label text-[var(--accent-vermilion)]">
                {MONOGRAPH_DATA.part3.meta.code}
              </span>
              <h2 className="heading-chapter mt-1 mb-2">
                {MONOGRAPH_DATA.part3.meta.title}
              </h2>
              <p className="prose-body text-sm text-[var(--ink-secondary)] m-0">
                {MONOGRAPH_DATA.part3.meta.subtitle}
              </p>
            </header>

            <LiteraryStorySpread item={MONOGRAPH_DATA.part3.shortStory} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MONOGRAPH_DATA.part3.ngsDeepDiveParagraphs.map((p, idx) => (
                <div
                  key={idx}
                  className="p-5 border border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)] font-prose text-sm leading-relaxed"
                >
                  {p}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PHẦN IV */}
        {showPart('PART_4') && (
          <section className="space-y-6">
            <header className="pb-4 border-b border-[var(--rule-paper)]">
              <span className="meta-label text-[var(--accent-vermilion)]">
                {MONOGRAPH_DATA.part4.meta.code}
              </span>
              <h2 className="heading-chapter mt-1 mb-2">
                {MONOGRAPH_DATA.part4.meta.title}
              </h2>
              <p className="prose-body text-sm text-[var(--ink-secondary)] m-0">
                {MONOGRAPH_DATA.part4.meta.subtitle}
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MONOGRAPH_DATA.part4.nationRenewalItems.map((item) => (
                <article
                  key={item.id}
                  className="p-5 border border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)]"
                >
                <div className="flex items-center justify-between gap-2 meta-label text-[10px] text-[var(--accent-vermilion)]">
                  <span>{item.location}</span>
                  <InlineCitationBadge sourceId={item.sourceId} />
                </div>
                <h4 className="font-display text-base mt-2 mb-2">
                  {item.title}
                </h4>
                <p className="font-prose text-sm text-[var(--ink-secondary)] mt-2 mb-0">
                  {item.narrative}
                </p>
                </article>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {MONOGRAPH_DATA.part4.studentEssays.map((e) => (
                <div
                  key={e.id}
                  className="p-5 border border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)]"
                >
                  <h4 className="font-display text-base m-0">{e.title}</h4>
                  <p className="meta-label text-[10px] text-[var(--ink-muted)] mt-1 mb-2">
                    {e.authorLabel}
                  </p>
                  <p className="font-prose text-sm text-[var(--ink-secondary)] m-0">
                    {e.paragraphs[0]}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PHẦN V & VI */}
        {showPart('PART_5') && (
          <section className="space-y-6">
            <header className="pb-4 border-b border-[var(--rule-paper)]">
              <span className="meta-label text-[var(--accent-vermilion)]">
                {MONOGRAPH_DATA.part5.meta.code}
              </span>
              <h2 className="heading-chapter mt-1 mb-2">
                {MONOGRAPH_DATA.part5.meta.title}
              </h2>
              <p className="prose-body text-sm text-[var(--ink-secondary)] m-0">
                {MONOGRAPH_DATA.part5.meta.subtitle}
              </p>
            </header>

            {MONOGRAPH_DATA.part5.culturalEssays.map((essay) => (
              <LiteraryStorySpread key={essay.id} item={essay} />
            ))}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MONOGRAPH_DATA.part5.tactics.map((t) => (
                <div
                  key={t.id}
                  className="p-5 border border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)]"
                >
                  <div className="flex items-center gap-2 meta-label text-[10px] text-[var(--accent-vermilion)]">
                    <Shield size={12} strokeWidth={1.25} />
                    <span>{t.code}</span>
                  </div>
                  <h4 className="font-display text-base mt-1.5 mb-2">
                    {t.name}
                  </h4>
                  <p className="font-prose text-sm text-[var(--ink-secondary)] m-0">
                    {t.mechanism}
                  </p>
                  <p className="font-ui text-xs text-[var(--ink-primary)] mt-3 mb-0 pt-2 border-t border-[var(--rule-paper)]">
                    <strong>Phản bác &amp; Công nghệ:</strong> {t.counterMeasure}
                  </p>
                </div>
              ))}
            </div>

            <FactCheckDossierView cases={filteredFactChecks} />
          </section>
        )}

        {showPart('PART_6') && (
          <section className="space-y-6">
            <header className="pb-4 border-b border-[var(--rule-paper)]">
              <span className="meta-label text-[var(--accent-vermilion)]">
                {MONOGRAPH_DATA.part6.meta.code}
              </span>
              <h2 className="heading-chapter mt-1 mb-2">
                {MONOGRAPH_DATA.part6.meta.title}
              </h2>
              <p className="prose-body text-sm text-[var(--ink-secondary)] m-0">
                {MONOGRAPH_DATA.part6.meta.subtitle}
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 border border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)]">
                <h3 className="font-display text-lg mt-0 mb-3">
                  Kiến trúc 3 tầng &amp; Bản Offline USB
                </h3>
                <ul className="space-y-2 pl-4 list-disc font-prose text-sm text-[var(--ink-secondary)] m-0">
                  {MONOGRAPH_DATA.part6.transferSpec.architectureOverview.map(
                    (line, i) => (
                      <li key={i}>{line}</li>
                    )
                  )}
                  {MONOGRAPH_DATA.part6.transferSpec.offlineUsbGuide.map(
                    (line, i) => (
                      <li key={`usb-${i}`}>{line}</li>
                    )
                  )}
                </ul>
              </div>

              <div className="p-6 border border-[var(--rule-paper)] bg-[var(--bg-paper-elevated)]">
                <h3 className="font-display text-lg mt-0 mb-3">
                  Kịch bản Video Promo 6 phân cảnh (2 phút 30 giây)
                </h3>
                <ol className="space-y-2 pl-4 list-decimal font-prose text-sm text-[var(--ink-secondary)] m-0">
                  {MONOGRAPH_DATA.part6.promoVideoScenes.map((scene) => (
                    <li key={scene.sceneIndex}>
                      <strong>
                        Phân cảnh {scene.sceneIndex} ({scene.timecode}):
                      </strong>{' '}
                      {scene.voiceoverText}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default ArchiveVaultPage;
