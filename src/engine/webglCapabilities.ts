export interface WebGLAssessment {
  supported: boolean;
  reducedMotion: boolean;
  reason?: string;
}

/**
 * Kiểm tra khả năng WebGL và tùy chọn giảm chuyển động trước khi mount cảnh 3D.
 */
export function assessWebGLCapabilities(): WebGLAssessment {
  if (typeof window === 'undefined') {
    return { supported: false, reducedMotion: false, reason: 'no-window' };
  }

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (reducedMotion) {
    return {
      supported: false,
      reducedMotion: true,
      reason: 'prefers-reduced-motion',
    };
  }

  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl');

    if (!gl) {
      return {
        supported: false,
        reducedMotion: false,
        reason: 'webgl-unavailable',
      };
    }

    return { supported: true, reducedMotion: false };
  } catch {
    return {
      supported: false,
      reducedMotion: false,
      reason: 'webgl-error',
    };
  }
}

/**
 * Giám sát FPS trong khoảng thời gian đầu: nếu trung bình < 24 FPS kéo dài > 2 giây
 * sẽ kích hoạt callback hạ cấp sang chế độ 2D Parallax mượt mà.
 */
export class FpsWatchdog {
  private frames = 0;
  private lowFpsAccumulatedMs = 0;
  private lastSampleTime = 0;
  private triggered = false;

  reset(now: number) {
    this.frames = 0;
    this.lowFpsAccumulatedMs = 0;
    this.lastSampleTime = now;
    this.triggered = false;
  }

  tick(now: number, onFallback: () => void) {
    if (this.triggered) return;
    if (this.lastSampleTime === 0) {
      this.lastSampleTime = now;
      return;
    }

    this.frames += 1;
    const elapsed = now - this.lastSampleTime;

    if (elapsed >= 500) {
      const fps = (this.frames * 1000) / elapsed;
      if (fps < 24) {
        this.lowFpsAccumulatedMs += elapsed;
        if (this.lowFpsAccumulatedMs > 2000) {
          this.triggered = true;
          onFallback();
        }
      } else {
        this.lowFpsAccumulatedMs = 0;
      }

      this.frames = 0;
      this.lastSampleTime = now;
    }
  }
}
