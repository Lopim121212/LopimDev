import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react';
import { asset } from '../lib/asset';
import { useLockBodyScroll } from '../lib/hooks';

export type LightboxData = {
  title: string;
  subtitle?: string;
  description?: string;
  link?: string;
  video?: string;
  /** obrazy galerii; pierwszy slajd to wideo, jesli istnieje */
  images: string[];
  tags?: string[];
};

type Props = {
  data: LightboxData | null;
  onClose: () => void;
};

export default function Lightbox({ data, onClose }: Props) {
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<Element | null>(null);

  const open = data !== null;
  useLockBodyScroll(open);

  // slajdy: wideo (opcjonalnie) + obrazy
  const slides: Array<{ type: 'video' | 'image'; src: string }> = data
    ? [
        ...(data.video ? [{ type: 'video' as const, src: data.video }] : []),
        ...data.images.map((src) => ({ type: 'image' as const, src })),
      ]
    : [];

  const count = slides.length;

  const next = useCallback(() => setIndex((i) => (count ? (i + 1) % count : 0)), [count]);
  const prev = useCallback(() => setIndex((i) => (count ? (i - 1 + count) % count : 0)), [count]);

  useEffect(() => {
    if (open) setIndex(0);
  }, [open, data?.title]);

  // zapamietaj fokus i oddaj go po zamknieciu
  useEffect(() => {
    if (!open) return;
    lastFocused.current = document.activeElement;
    const t = window.setTimeout(() => closeRef.current?.focus(), 60);
    return () => {
      window.clearTimeout(t);
      (lastFocused.current as HTMLElement | null)?.focus?.();
    };
  }, [open]);

  // klawiatura: Esc / strzalki + pulapka fokusu w modalu
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        next();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
        return;
      }
      if (e.key === 'Tab') {
        const root = dialogRef.current;
        if (!root) return;
        const focusables = root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, next, prev, onClose]);

  const current = slides[index];

  return (
    <AnimatePresence>
      {open && data && (
        <motion.div
          className="fixed inset-0 z-[65] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* tlo */}
          <button
            type="button"
            aria-label="Close preview"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-void/85 backdrop-blur-md"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Preview: ${data.title}`}
            className="glass relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-card"
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.99 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* media */}
            <div className="relative aspect-video w-full shrink-0 bg-black">
              {current?.type === 'video' ? (
                <video
                  key={current.src}
                  className="h-full w-full object-cover"
                  src={asset(current.src)}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              ) : current ? (
                <img
                  key={current.src}
                  className="h-full w-full object-cover"
                  src={asset(current.src)}
                  alt={`${data.title} — preview ${index + 1} of ${count}`}
                  decoding="async"
                />
              ) : null}

              {/* strzalki */}
              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous slide"
                    className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-pill border border-white/15 bg-void/60 text-text backdrop-blur transition-colors hover:bg-void/85"
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next slide"
                    className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-pill border border-white/15 bg-void/60 text-text backdrop-blur transition-colors hover:bg-void/85"
                  >
                    <ArrowRight size={18} />
                  </button>

                  <p
                    className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-pill border border-white/12 bg-void/70 px-3 py-1 text-xs tabular text-text-dim backdrop-blur"
                    aria-live="polite"
                  >
                    {index + 1} / {count}
                  </p>
                </>
              )}

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-pill border border-white/15 bg-void/60 text-text backdrop-blur transition-colors hover:bg-void/85"
              >
                <X size={18} />
              </button>
            </div>

            {/* opis */}
            <div className="overflow-y-auto p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="glow-text text-2xl sm:text-3xl">{data.title}</h3>
                  {data.subtitle && <p className="mt-1.5 text-sm text-text-dim">{data.subtitle}</p>}
                </div>

                {data.link && (
                  <a
                    href={data.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary shrink-0 !py-2.5 text-sm"
                  >
                    Open on Roblox
                    <ExternalLink size={15} />
                  </a>
                )}
              </div>

              {data.description && (
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-dim sm:text-base">
                  {data.description}
                </p>
              )}

              {data.tags && data.tags.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {data.tags.map((t) => (
                    <li key={t} className="pill !py-1.5 !text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              <p className="mt-6 text-xs text-text-dim/70">
                Keyboard: <kbd>←</kbd> <kbd>→</kbd> change slide, <kbd>Esc</kbd> to close.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
