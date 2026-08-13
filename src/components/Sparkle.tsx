/**
 * Bialy "+" blysk z grafiki awatara. Czteroramienna gwiazdka o wklesłych bokach.
 * Uzywany przy naglowkach sekcji, w hero i w stopce.
 */
type Props = {
  size?: number;
  className?: string;
  /** opoznienie pulsowania, zeby kilka sparkli nie migalo rownoczesnie */
  delay?: number;
  animate?: boolean;
};

export default function Sparkle({ size = 18, className = '', delay = 0, animate = true }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={`${animate ? 'animate-sparkle-pulse' : ''} ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <path
        d="M12 0c.5 6.2 5.3 11 11.5 11.5C17.3 12 12.5 16.8 12 23c-.5-6.2-5.3-11-11.5-11.5C6.7 11 11.5 6.2 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}
