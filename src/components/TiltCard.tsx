import { useRef, type ReactNode } from 'react';
import { useIsTouch, usePrefersReducedMotion } from '../lib/hooks';

type Props = {
  children: ReactNode;
  className?: string;
  /** maksymalne wychylenie w stopniach */
  max?: number;
  onClick?: () => void;
};

/**
 * Tilt 3D podazajacy za kursorem. Perspektywa siedzi na wrapperze,
 * a obrot na dziecku - dzieki temu cien i poswiata nie "plywaja".
 */
export default function TiltCard({ children, className = '', max = 7, onClick }: Props) {
  const inner = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const reduced = usePrefersReducedMotion();
  const touch = useIsTouch();
  const disabled = reduced || touch;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    const el = inner.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;

    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.transform = `rotateX(${-py * max * 2}deg) rotateY(${px * max * 2}deg) translateY(-6px) scale(1.012)`;
    });
  };

  const onLeave = () => {
    if (disabled) return;
    cancelAnimationFrame(raf.current);
    const el = inner.current;
    if (el) el.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
  };

  return (
    <div
      className={className}
      style={{ perspective: '1100px' }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={onClick}
    >
      {/* h-full musi byc tez tutaj - inaczej `h-full` na karcie liczy sie
          wzgledem diva o wysokosci auto i karty w rzedzie nie wyrownuja sie */}
      <div
        ref={inner}
        className="h-full"
        style={{
          transformStyle: 'preserve-3d',
          transition: 'transform 0.45s cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        {children}
      </div>
    </div>
  );
}
