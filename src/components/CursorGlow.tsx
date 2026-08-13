import { useEffect, useRef } from 'react';
import { useIsTouch, usePrefersReducedMotion } from '../lib/hooks';

/**
 * Bialy radialny blur podazajacy za kursorem, z mix-blend-mode: screen.
 * Wylaczony na dotyku i przy prefers-reduced-motion.
 */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const touch = useIsTouch();
  const reduced = usePrefersReducedMotion();
  const disabled = touch || reduced;

  useEffect(() => {
    if (disabled) return;
    const el = ref.current;
    if (!el) return;

    // pozycja docelowa i aktualna - lerp daje "leniwe" podazanie
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;
    let raf = 0;
    let visible = false;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        el.style.opacity = '1';
      }
    };
    const onLeave = () => {
      visible = false;
      el.style.opacity = '0';
    };

    const loop = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      el.style.transform = `translate3d(${cx - 300}px, ${cy - 300}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[55] h-[600px] w-[600px] opacity-0 mix-blend-screen transition-opacity duration-500"
      style={{
        background:
          'radial-gradient(circle, rgba(255,255,255,0.075) 0%, rgba(180,92,217,0.05) 32%, transparent 62%)',
      }}
    />
  );
}
