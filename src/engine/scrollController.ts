import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

class ScrollController {
  private lenis: Lenis | null = null;
  private rafCallback: ((time: number) => void) | null = null;

  init(): Lenis | null {
    if (typeof window === 'undefined') return null;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return null;
    }

    if (this.lenis) return this.lenis;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    this.rafCallback = raf;
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    this.lenis = lenis;
    return lenis;
  }

  scrollToSection(elementId: string) {
    const target = document.getElementById(elementId);
    if (!target) return;

    if (this.lenis) {
      this.lenis.scrollTo(target, { offset: -52, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }

  destroy() {
    if (this.rafCallback) {
      gsap.ticker.remove(this.rafCallback);
      this.rafCallback = null;
    }
    if (this.lenis) {
      this.lenis.destroy();
      this.lenis = null;
    }
  }
}

export const scrollController = new ScrollController();
