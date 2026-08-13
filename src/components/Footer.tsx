import { profile } from '../data/content';
import Sparkle from './Sparkle';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] py-10">
      <div
        aria-hidden="true"
        className="pattern-stripes fade-x pointer-events-none absolute inset-x-0 top-0 h-14 opacity-60"
      />

      <div className="shell relative flex flex-col items-center justify-between gap-5 sm:flex-row">
        <p className="flex items-center gap-2.5 font-display text-sm font-semibold tracking-tight text-text">
          <Sparkle size={13} className="text-white" delay={1.2} />
          {profile.name}
        </p>

        <p className="text-xs text-text-dim">
          © {new Date().getFullYear()} — {profile.tagline}
        </p>
      </div>
    </footer>
  );
}
