import { useEffect, useState } from 'react';
import { audioManager, type AmbientTrackKey } from './engine/audioManager';
import { scrollController } from './engine/scrollController';
import { TopControlBar } from './components/chrome/TopControlBar';
import { ChapterDrawer } from './components/chrome/ChapterDrawer';
import { SubtitleBar } from './components/chrome/SubtitleBar';
import { PrologueSection } from './components/prologue/PrologueSection';
import { Chapter1Section } from './components/chapter1/Chapter1Section';
import { Chapter2Section } from './components/chapter2/Chapter2Section';
import { Chapter3Section } from './components/chapter3/Chapter3Section';
import { EpilogueSection } from './components/epilogue/EpilogueSection';
import { PrintBookLayout } from './components/epilogue/PrintBookLayout';

export function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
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

  // Đồng bộ màu nền chương, mã phân đoạn và nhạc nền theo vùng đang xem
  useEffect(() => {
    const themedNodes = document.querySelectorAll<HTMLElement>('[data-theme-target]');
    const sectionNodes = document.querySelectorAll<HTMLElement>('[data-section-code]');
    const ambientNodes = document.querySelectorAll<HTMLElement>('[data-ambient]');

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
            const key = entry.target.getAttribute('data-ambient') as AmbientTrackKey | null;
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

        <ChapterDrawer
          open={drawerOpen}
          activeSectionId={activeSectionId}
          onClose={() => setDrawerOpen(false)}
          onSelectSection={(id) => scrollController.scrollToSection(id)}
        />

        <main className="pt-12">
          <PrologueSection
            onStartWithAudio={handleStartWithAudio}
            onStartMuted={handleStartMuted}
          />
          <Chapter1Section />
          <Chapter2Section />
          <Chapter3Section />
          <EpilogueSection />
        </main>

        <SubtitleBar
          visible={audioState.subtitleEnabled || !audioState.soundEnabled}
          text={audioState.currentSubtitle}
        />
      </div>

      {/* Bố cục sách in khổ A4 chỉ hiện khi @media print */}
      <PrintBookLayout />
    </>
  );
}

export default App;
