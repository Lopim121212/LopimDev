/**
 * Delikatne ziarno na calej stronie. Inline SVG feTurbulence zakodowany w data-URI,
 * zeby nie generowac dodatkowego requestu. Nie lapie zdarzen myszy.
 */
const NOISE = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`;

export default function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] opacity-[0.03] mix-blend-overlay"
      style={{
        backgroundImage: `url("data:image/svg+xml;utf8,${encodeURIComponent(NOISE)}")`,
        backgroundSize: '180px 180px',
      }}
    />
  );
}
