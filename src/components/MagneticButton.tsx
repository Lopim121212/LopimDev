import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { useMagnetic } from '../lib/hooks';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  strength?: number;
};

/**
 * Przycisk-link, ktory lekko przyciaga sie do kursora.
 * Warstwa zewnetrzna trzyma layout, wewnetrzna przesuwa sie - dzieki temu
 * hit-area nie ucieka spod myszy.
 */
export default function MagneticButton({
  children,
  variant = 'primary',
  strength = 0.28,
  className = '',
  ...rest
}: Props) {
  const ref = useMagnetic<HTMLSpanElement>(strength);

  return (
    <a
      {...rest}
      className={`group inline-block rounded-ctl ${className}`}
    >
      <span
        ref={ref}
        className={`btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} w-full`}
        style={{ transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1)' }}
      >
        {children}
      </span>
    </a>
  );
}
