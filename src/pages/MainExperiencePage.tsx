import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { audioManager, type AmbientTrackKey } from '../engine/audioManager';
import { scrollController } from '../engine/scrollController';
import { PROMO_VIDEO_SCENES } from '../content/monograph/part6AppendixAndSources';
import { TopControlBar } from '../components/chrome/TopControlBar';
import { ChapterDrawer } from '../components/chrome/ChapterDrawer';
import { SubtitleBar } from '../components/chrome/SubtitleBar';
import { PrologueSection } from '../components/prologue/PrologueSection';
import { Chapter1Section } from '../components/chapter1/Chapter1Section';
import { Chapter2Section } from '../components/chapter2/Chapter2Section';
import { Chapter3Section } from '../components/chapter3/Chapter3Section';
import { EpilogueSection } from '../components/epilogue/EpilogueSection';
import { PrintBookLayout } from '../components/epilogue/PrintBookLayout';

export function MainExperiencePage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cleanStageMode, setCleanStageMode] = useState(false);
  const [promoSceneIdx, setPromoSceneIdx] = useState(0);
  const [stageControlsActive, setStageControlsActive] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionCode, setActiveSectionCode] = useState(
    'MỞ ĐẦU // NGHI THỨC MỞ HỒ SƠ'
  );
  const [activeSectionId, setActiveSectionId] = useState('prologue');

  const [audioState, setAudioState] = useState(() => audioManager.getSnapshot());

  useEffect(() => {
    const unsub = audioManager.subscribe(setAudioState);
    scrollController.init();

    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress((window.scrollY / total) * 100);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      unsub();
      window.removeEventListener('scroll', onScroll);
      scrollController.destroy();
    };
  }, []);

  useEffect(() => {
    const themedNodes =
      document.querySelectorAll<HTMLElement>('[data-theme-target]');
    const sectionNodes =
      document.querySelectorAll<HTMLElement>('[data-section-code]');
    const ambientNodes =
      document.querySelectorAll<HTMLElement>('[data-ambient]');

    const themeObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const theme = entry.target.getAttribute('data-theme-target');
            if (theme) {
              document.documentElement.setAttribute('data-theme', theme);
            }
          }
        }
      },
      { threshold: 0.2 }
    );

    const codeObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const code = entry.target.getAttribute('data-section-code');
            const id = entry.target.getAttribute('id');
            if (code) setActiveSectionCode(code);
            if (id) setActiveSectionId(id);
          }
        }
      },
      { threshold: 0.3 }
    );

    const ambientObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const key = entry.target.getAttribute(
              'data-ambient'
            ) as AmbientTrackKey | null;
            if (key) {
              audioManager.playAmbient(key);
            }
          }
        }
      },
      { threshold: 0.25 }
    );

    themedNodes.forEach((n) => themeObs.observe(n));
    sectionNodes.forEach((n) => codeObs.observe(n));
    ambientNodes.forEach((n) => ambientObs.observe(n));

    return () => {
      themeObs.disconnect();
      codeObs.disconnect();
      ambientObs.disconnect();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.shiftKey && e.key.toLowerCase() === 'v') {
        e.preventDefault();
        setCleanStageMode((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('clean-stage-mode', cleanStageMode);
    if (!cleanStageMode) return;
    setStageControlsActive(true);
    const timer = window.setTimeout(() => setStageControlsActive(false), 3000);
    return () => {
      window.clearTimeout(timer);
    };
  }, [cleanStageMode, promoSceneIdx]);

  useEffect(() => {
    return () => {
      document.documentElement.classList.remove('clean-stage-mode');
    };
  }, []);

  const jumpToPromoScene = (nextIdx: number) => {
    const bounded = Math.max(0, Math.min(PROMO_VIDEO_SCENES.length - 1, nextIdx));
    setPromoSceneIdx(bounded);
    const target = PROMO_VIDEO_SCENES[bounded]?.linkedRouteOrAnchor;
    if (target) {
      if (target === 'hero-cover') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        scrollController.scrollToSection(target);
      }
    }
  };

  const handleStartWithAudio = () => {
    audioManager.setSoundEnabled(true);
    audioManager.playAmbient('prologue');
    audioManager.playFoley('page');
    scrollController.scrollToSection('chapter-1');
  };

  const handleStartMuted = () => {
    audioManager.setSoundEnabled(false);
    audioManager.setSubtitleEnabled(true);
    scrollController.scrollToSection('chapter-1');
  };

  return (
    <>
      <div className="web-interactive-root min-h-screen">
        {!cleanStageMode && (
          <TopControlBar
            activeSectionCode={activeSectionCode}
            scrollProgress={scrollProgress}
            soundEnabled={audioState.soundEnabled}
            voiceEnabled={audioState.voiceEnabled}
            subtitleEnabled={audioState.subtitleEnabled}
            onToggleDrawer={() => setDrawerOpen(true)}
            onToggleSound={() =>
              audioManager.setSoundEnabled(!audioState.soundEnabled)
            }
            onToggleVoice={() =>
              audioManager.setVoiceEnabled(!audioState.voiceEnabled)
            }
            onToggleSubtitle={() =>
              audioManager.setSubtitleEnabled(!audioState.subtitleEnabled)
            }
          />
        )}

        <ChapterDrawer
          open={drawerOpen}
          activeSectionId={activeSectionId}
          cleanStageMode={cleanStageMode}
          onToggleCleanStage={() => setCleanStageMode((prev) => !prev)}
          onClose={() => setDrawerOpen(false)}
          onSelectSection={(id) => scrollController.scrollToSection(id)}
        />

        <main className={cleanStageMode ? '' : 'pt-12'}>
          <PrologueSection
            onStartWithAudio={handleStartWithAudio}
            onStartMuted={handleStartMuted}
          />
          <Chapter1Section />

          {/* Khổ thơ 4 câu chuyển nhịp giữa Chương 1 và Chương 2 */}
          <aside
            data-theme="paper"
            data-theme-target="paper"
            className="bg-[var(--bg-paper)] text-[var(--ink-primary)] border-y border-[var(--rule-paper)] py-14 md:py-16"
          >
            <div className="editorial-container">
              <div className="mx-auto max-w-[440px] text-center">
                <p className="meta-label text-[10px] tracking-[0.24em] text-[var(--accent-vermilion)] m-0">
                  SÁNG TÁC VĂN HỌC GỐC // NHỊP CHUYỂN CHƯƠNG
                </p>
                <div className="mx-auto my-4 h-[1px] w-8 bg-[var(--accent-vermilion)]" />
                <div className="space-y-1.5 font-serif italic text-[17px] leading-[1.85] text-[var(--ink-primary)]">
                  <p className="m-0">Có những dòng tên nằm sâu trong lòng đất,</p>
                  <p className="m-0">Nắng bảy mươi mùa không xóa nổi nét mực xanh.</p>
                  <p className="m-0">Hôm nay ánh đèn phòng thí nghiệm thức thâu canh,</p>
                  <p className="m-0">Gọi từng người con trở về trong tên thật.</p>
                </div>
              </div>
            </div>
          </aside>

          <Chapter2Section />
          <Chapter3Section />
          <EpilogueSection />
        </main>

        {cleanStageMode && (
          <div
            onMouseEnter={() => setStageControlsActive(true)}
            onMouseLeave={() => setStageControlsActive(false)}
            className={`no-print fixed bottom-4 left-4 z-50 flex items-center gap-2 border border-[var(--rule-paper)] bg-[#141312]/90 px-3 py-2 text-[#F2EEE5] transition-opacity duration-500 ${
              stageControlsActive ? 'opacity-100' : 'opacity-20 hover:opacity-100'
            }`}
          >
            <button
              type="button"
              onClick={() => jumpToPromoScene(promoSceneIdx - 1)}
              disabled={promoSceneIdx === 0}
              className="p-1 hover:text-[#D4A75A] disabled:opacity-30 cursor-pointer"
              aria-label="Phân cảnh trước"
            >
              <ChevronLeft size={14} strokeWidth={1.25} />
            </button>
            <span className="font-mono text-[11px] tracking-[0.1em]">
              CẢNH {promoSceneIdx + 1}/{PROMO_VIDEO_SCENES.length} ·{' '}
              {PROMO_VIDEO_SCENES[promoSceneIdx]?.timecode}
            </span>
            <button
              type="button"
              onClick={() => jumpToPromoScene(promoSceneIdx + 1)}
              disabled={promoSceneIdx === PROMO_VIDEO_SCENES.length - 1}
              className="p-1 hover:text-[#D4A75A] disabled:opacity-30 cursor-pointer"
              aria-label="Phân cảnh tiếp theo"
            >
              <ChevronRight size={14} strokeWidth={1.25} />
            </button>
            <button
              type="button"
              onClick={() => setCleanStageMode(false)}
              className="ml-1 border-l border-white/20 pl-2 hover:text-[#D4A75A] cursor-pointer"
              aria-label="Thoát Clean Stage Mode"
            >
              <X size={14} strokeWidth={1.25} />
            </button>
          </div>
        )}

        <SubtitleBar
          visible={audioState.subtitleEnabled || !audioState.soundEnabled}
          text={audioState.currentSubtitle}
        />
      </div>

      <PrintBookLayout />
    </>
  );
}

export default MainExperiencePage;
