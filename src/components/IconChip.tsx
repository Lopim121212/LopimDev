import { asset } from '../lib/asset';

type Props = {
  src: string;
  alt: string;
  /** bok kwadratu w px */
  size?: number;
  className?: string;
};

/**
 * Kolorowa ikona z packa osadzona w szklanym kwadracie (radius 10px)
 * z wewnetrzna poswiata. Jedyne miejsce, gdzie kolor dostaje wiecej miejsca.
 */
export default function IconChip({ src, alt, size = 52, className = '' }: Props) {
  return (
    <span className={`icon-chip ${className}`} style={{ width: size, height: size }}>
      <img
        src={asset(src)}
        alt={alt}
        width={Math.round(size * 0.62)}
        height={Math.round(size * 0.62)}
        loading="lazy"
        decoding="async"
        style={{ width: size * 0.62, height: size * 0.62 }}
      />
    </span>
  );
}
