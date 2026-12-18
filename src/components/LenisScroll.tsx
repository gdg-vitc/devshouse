'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

// Add TypeScript declaration for the global window object
declare global {
  interface Window {
    _lenis?: Lenis
  }
}

export default function LenisScroll() {
  useEffect(() => {
    // Respect user preference for reduced motion
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    // Initialize Lenis for smooth scrolling (per latest docs)
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1,
      autoResize: true,
      infinite: false,
      anchors: {
        offset: 80, // account for fixed navbar height
      },
      prevent: (node) =>
        node.hasAttribute('data-lenis-prevent') ||
        node.closest?.('[data-lenis-prevent]') !== null,
    });

    // Expose lenis globally for utilities like scroll-to-top button
    window._lenis = lenis;

    // Cleanup on unmount
    return () => {
      lenis.destroy();
      window._lenis = undefined;
    };
  }, []);

  return null;
}
