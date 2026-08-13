import { useEffect, useRef } from 'react';
import { useIsTouch, usePrefersReducedMotion } from '../lib/hooks';

/**
 * Siatka kropek (halftone) z efektem rybiego oka pod kursorem: kropki bliżej
 * myszki rosna, rozjezdzaja sie na zewnatrz i lekko lapia fiolet z palety.
 *
 * Dlaczego canvas, a nie CSS: `.pattern-halftone` to jeden `radial-gradient`
 * powtarzany w tle - nie da sie skalowac pojedynczej kropki. Canvas pozwala
 * policzyc promien i przesuniecie osobno dla kazdej.
 *
 * Canvas siedzi WEWNATRZ diva z klasa wzoru, wiec dziedziczy jego maske
 * (wygaszanie przy krawedziach) i `opacity` - uklad warstw zostaje bez zmian.
 * Klasa `.pattern-halftone` ma wtedy wygaszone `background-image` (index.css),
 * zeby kropki sie nie dublowaly.
 *
 * Na dotyku i przy prefers-reduced-motion canvas sie nie renderuje - zostaje
 * statyczny wzor z CSS.
 */

const DOT_R = 1.05; // bazowy promien kropki
const DOT_A = 0.16; // bazowa przezroczystosc
const LENS_R = 190; // zasieg "soczewki"
const GROW = 2.8; // ile razy kropka rosnie w centrum
// Wypchniecie liczymy jako ulamek rozstawu siatki. Na sztywno (np. 14 px)
// przy gestej siatce hero kropki odjezdzaly o cala komorke i w srodku
// robila sie dziura - efekt wygladal jak pierscien, a nie powiekszenie.
const PUSH_RATIO = 0.5;
const A_BOOST = 0.5; // dodatkowa jasnosc w centrum

/* ------------------------------------------------------------------------- */
/* Wspolny kursor + jeden rAF na cala strone (zamiast petli w kazdej instancji) */

type Tick = (cx: number, cy: number) => void;

const subscribers = new Set<Tick>();
let targetX = -9999;
let targetY = -9999;
let smoothX = -9999;
let smoothY = -9999;
let rafId = 0;

function onPointerMove(e: PointerEvent) {
  targetX = e.clientX;
  targetY = e.clientY;
}

function onPointerLeave() {
  targetX = -9999;
  targetY = -9999;
}

function loop() {
  smoothX += (targetX - smoothX) * 0.16;
  smoothY += (targetY - smoothY) * 0.16;
  for (const fn of subscribers) fn(smoothX, smoothY);
  rafId = requestAnimationFrame(loop);
}

function subscribe(fn: Tick) {
  if (subscribers.size === 0) {
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    rafId = requestAnimationFrame(loop);
  }
  subscribers.add(fn);

  return () => {
    subscribers.delete(fn);
    if (subscribers.size === 0) {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    }
  };
}

/* ------------------------------------------------------------------------- */

type Props = {
  /** klasy warstwy - zwykle "pointer-events-none absolute inset-0 opacity-40" */
  className?: string;
  /** gestsza siatka (hero) */
  dense?: boolean;
};

export default function Halftone({ className = '', dense = false }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const touch = useIsTouch();
  const reduced = usePrefersReducedMotion();
  const active = !touch && !reduced;

  const spacing = dense ? 14 : 22;
  const baseR = dense ? 1.2 : DOT_R;
  const baseA = dense ? 0.22 : DOT_A;

  // wlaczamy wygaszenie CSS-owego wzoru dopiero, gdy canvas naprawde dziala
  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    root.dataset.halftone = 'canvas';
    return () => {
      delete root.dataset.halftone;
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dirty = true;
    let hadLens = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirty = true;
    };

    /** lx/ly - pozycja kursora we wspolrzednych canvasu (moze byc poza nim) */
    const draw = (lx: number, ly: number, withLens: boolean) => {
      ctx.clearRect(0, 0, w, h);
      const lens2 = LENS_R * LENS_R;

      for (let y = spacing / 2; y < h + spacing; y += spacing) {
        for (let x = spacing / 2; x < w + spacing; x += spacing) {
          let px = x;
          let py = y;
          let r = baseR;
          let a = baseA;
          let f = 0;

          if (withLens) {
            const dx = x - lx;
            const dy = y - ly;
            const d2 = dx * dx + dy * dy;
            if (d2 < lens2) {
              const d = Math.sqrt(d2) || 0.0001;
              const t = 1 - d / LENS_R;
              f = t * t * (3 - 2 * t); // smoothstep
              const push = f * spacing * PUSH_RATIO;
              px = x + (dx / d) * push;
              py = y + (dy / d) * push;
              r = baseR * (1 + f * GROW);
              a = baseA + f * A_BOOST;
            }
          }

          // w centrum soczewki kropki lekko wpadaja w fiolet (akcent z palety)
          if (f > 0.02) {
            ctx.fillStyle = `rgba(255,${Math.round(255 - 95 * f)},${Math.round(255 - 40 * f)},${a})`;
          } else {
            ctx.fillStyle = `rgba(255,255,255,${a})`;
          }

          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = (cx: number, cy: number) => {
      const rect = parent.getBoundingClientRect();

      // poza ekranem - nie ma po co przerysowywac
      if (rect.bottom < -LENS_R || rect.top > window.innerHeight + LENS_R) {
        if (dirty) {
          draw(-9999, -9999, false);
          dirty = false;
          hadLens = false;
        }
        return;
      }

      const lx = cx - rect.left;
      const ly = cy - rect.top;
      const inRange =
        lx > -LENS_R && lx < rect.width + LENS_R && ly > -LENS_R && ly < rect.height + LENS_R;

      // rysujemy tylko gdy soczewka jest w poblizu albo wlasnie z niej wyjechala
      if (!inRange && !hadLens && !dirty) return;

      draw(lx, ly, inRange);
      hadLens = inRange;
      dirty = false;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    resize();

    const unsubscribe = subscribe(tick);

    return () => {
      unsubscribe();
      ro.disconnect();
    };
  }, [active, spacing, baseR, baseA]);

  return (
    <div aria-hidden="true" className={`${dense ? 'pattern-halftone-dense' : 'pattern-halftone'} ${className}`}>
      {active && <canvas ref={canvasRef} className="h-full w-full" />}
    </div>
  );
}
