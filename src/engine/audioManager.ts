import { Howl, Howler } from 'howler';

export type AmbientTrackKey = 'prologue' | 'ch1' | 'ch2' | 'ch3';
export type FoleyEffectKey = 'page' | 'tick' | 'candle';

const AMBIENT_TRACKS: Record<AmbientTrackKey, string> = {
  prologue: './assets/audio/prologue-ambient.wav',
  ch1: './assets/audio/ch1-ambient.wav',
  ch2: './assets/audio/ch2-ambient.wav',
  ch3: './assets/audio/ch3-ambient.wav',
};

const FOLEY_TRACKS: Record<FoleyEffectKey, string> = {
  page: './assets/audio/foley-page.wav',
  tick: './assets/audio/foley-tick.wav',
  candle: './assets/audio/foley-candle.wav',
};

const MAX_AMBIENT_VOL = 0.35;
const DUCKED_AMBIENT_VOL = 0.1;
const MAX_FOLEY_VOL = 0.25;

type AudioStateListener = (state: {
  soundEnabled: boolean;
  voiceEnabled: boolean;
  subtitleEnabled: boolean;
  currentSubtitle: string;
  activeVoiceId: string | null;
}) => void;

class AudioManager {
  private soundEnabled = false;
  private voiceEnabled = true;
  private subtitleEnabled = true;
  private currentSubtitle = '';
  private activeVoiceId: string | null = null;

  private currentAmbientKey: AmbientTrackKey | null = null;
  private currentAmbientHowl: Howl | null = null;
  private voiceHowl: Howl | null = null;
  private activeFoleyHowl: Howl | null = null;

  private listeners = new Set<AudioStateListener>();

  subscribe(listener: AudioStateListener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  getSnapshot() {
    return {
      soundEnabled: this.soundEnabled,
      voiceEnabled: this.voiceEnabled,
      subtitleEnabled: this.subtitleEnabled,
      currentSubtitle: this.currentSubtitle,
      activeVoiceId: this.activeVoiceId,
    };
  }

  private emit() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  setSoundEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
    Howler.mute(!enabled);

    if (!enabled) {
      this.subtitleEnabled = true;
      if (this.currentAmbientHowl) {
        this.currentAmbientHowl.fade(this.currentAmbientHowl.volume(), 0, 400);
      }
    } else {
      if (Howler.ctx && Howler.ctx.state === 'suspended') {
        void Howler.ctx.resume();
      }
      this.playAmbient(this.currentAmbientKey ?? 'prologue');
    }
    this.emit();
  }

  setVoiceEnabled(enabled: boolean) {
    this.voiceEnabled = enabled;
    if (!enabled) {
      this.stopVoice();
    }
    this.emit();
  }

  setSubtitleEnabled(enabled: boolean) {
    this.subtitleEnabled = enabled;
    this.emit();
  }

  setSubtitleText(text: string) {
    this.currentSubtitle = text;
    this.emit();
  }

  /**
   * Phát nhạc nền theo chương với crossfade 1800ms.
   * Tự động bỏ qua im lặng nếu file audio chưa được bổ sung.
   */
  playAmbient(key: AmbientTrackKey) {
    if (this.currentAmbientKey === key && this.currentAmbientHowl?.playing()) {
      return;
    }

    const prevHowl = this.currentAmbientHowl;
    this.currentAmbientKey = key;

    if (!this.soundEnabled) {
      return;
    }

    if (prevHowl) {
      prevHowl.fade(prevHowl.volume(), 0, 1800);
      window.setTimeout(() => {
        prevHowl.stop();
        prevHowl.unload();
      }, 1850);
    }

    const targetVol = this.activeVoiceId ? DUCKED_AMBIENT_VOL : MAX_AMBIENT_VOL;

    try {
      const nextHowl = new Howl({
        src: [AMBIENT_TRACKS[key]],
        loop: true,
        volume: 0,
        onloaderror: () => {
          // Thiếu file âm thanh trong quá trình phát triển -> bỏ qua an toàn
        },
        onplayerror: () => {
          // Bị chặn autoplay -> giữ nguyên phụ đề
        },
      });
      nextHowl.play();
      nextHowl.fade(0, targetVol, 1800);
      this.currentAmbientHowl = nextHowl;
    } catch {
      this.currentAmbientHowl = null;
    }
  }

  /**
   * Phát giọng đọc ký sự / lời nhân chứng kèm audio ducking (hạ ambient xuống 0.10).
   */
  playVoice(
    id: string,
    url: string | undefined,
    fallbackSubtitle: string,
    onEnded?: () => void
  ) {
    this.stopVoice();
    this.activeVoiceId = id;
    this.currentSubtitle = fallbackSubtitle;

    if (!this.voiceEnabled || !url) {
      this.subtitleEnabled = true;
      this.emit();
      return;
    }

    if (!this.soundEnabled) {
      this.setSoundEnabled(true);
    }

    if (this.currentAmbientHowl) {
      this.currentAmbientHowl.fade(
        this.currentAmbientHowl.volume(),
        DUCKED_AMBIENT_VOL,
        400
      );
    }

    try {
      const howl = new Howl({
        src: [url],
        volume: 0.92,
        onloaderror: () => {
          // Fallback sang chế độ phụ đề nếu chưa có file mp3
          this.subtitleEnabled = true;
          this.emit();
        },
        onend: () => {
          this.restoreAmbientAfterVoice();
          this.activeVoiceId = null;
          this.emit();
          onEnded?.();
        },
      });
      howl.play();
      this.voiceHowl = howl;
    } catch {
      this.subtitleEnabled = true;
    }
    this.emit();
  }

  stopVoice() {
    if (this.voiceHowl) {
      this.voiceHowl.stop();
      this.voiceHowl.unload();
      this.voiceHowl = null;
    }
    if (this.activeVoiceId) {
      this.activeVoiceId = null;
      this.restoreAmbientAfterVoice();
      this.emit();
    }
  }

  private restoreAmbientAfterVoice() {
    if (this.currentAmbientHowl && this.soundEnabled) {
      this.currentAmbientHowl.fade(
        this.currentAmbientHowl.volume(),
        MAX_AMBIENT_VOL,
        800
      );
    }
  }

  /**
   * Micro-foley: tối đa 1 âm tại 1 thời điểm, âm lượng <= 0.25.
   */
  playFoley(key: FoleyEffectKey) {
    if (!this.soundEnabled) return;

    if (this.activeFoleyHowl) {
      this.activeFoleyHowl.stop();
      this.activeFoleyHowl.unload();
      this.activeFoleyHowl = null;
    }

    try {
      const foley = new Howl({
        src: [FOLEY_TRACKS[key]],
        volume: MAX_FOLEY_VOL,
        onloaderror: () => {
          // Bỏ qua im lặng nếu chưa có file
        },
        onend: () => {
          if (this.activeFoleyHowl === foley) {
            this.activeFoleyHowl = null;
          }
          foley.unload();
        },
      });
      this.activeFoleyHowl = foley;
      foley.play();
    } catch {
      // No-op
    }
  }
}

export const audioManager = new AudioManager();
