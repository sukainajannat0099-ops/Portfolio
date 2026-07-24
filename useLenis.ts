import { useEffect, useRef } from 'react';

/** Smooth scroll via Lenis, returns nothing; side-effect only. */
export function useLenis() {
  const lenisRef = useRef<any>(null);
  useEffect(() => {
    let lenis: any;
    let raf = 0;
    (async () => {
      const { default: Lenis } = await import('lenis');
      lenis = new Lenis({
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      const loop = (time: number) => {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    })();
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);
  return lenisRef;
}
