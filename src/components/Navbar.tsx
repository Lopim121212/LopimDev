import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems, profile } from '../data/content';
import { useActiveSection } from '../lib/hooks';
import Sparkle from './Sparkle';

const SECTION_IDS = navItems.map((n) => n.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Esc zamyka menu mobilne
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center">
      <nav
        aria-label="Main navigation"
        className={[
          'mt-3 flex items-center gap-2 rounded-pill border transition-all duration-500 sm:mt-4',
          scrolled
            ? 'w-[min(94vw,860px)] border-white/10 bg-white/[0.045] px-2 py-1.5 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-[18px] backdrop-saturate-150'
            : 'w-[min(96vw,1000px)] border-transparent bg-transparent px-3 py-2.5',
        ].join(' ')}
      >
        {/* logo / nick */}
        <a
          href="#hero"
          className="flex shrink-0 items-center gap-2 rounded-pill px-3 py-1.5 font-display text-sm font-semibold tracking-tight text-text"
        >
          <Sparkle size={14} className="text-white" delay={0.2} />
          <span className="glow-text">{profile.name}</span>
        </a>

        <div className="flex-1" />

        {/* linki - desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.slice(1).map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={[
                    'relative rounded-pill px-4 py-2 text-sm transition-colors duration-300',
                    isActive ? 'text-text' : 'text-text-dim hover:text-text',
                  ].join(' ')}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-pill border border-violet-hi/40 bg-violet-hi/[0.12] shadow-[0_0_24px_-6px_rgba(180,92,217,0.7),inset_0_1px_0_rgba(255,255,255,0.12)]"
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* burger - mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid h-10 w-10 place-items-center rounded-pill border border-white/10 bg-white/[0.04] text-text transition-colors hover:bg-white/[0.08] md:hidden"
        >
          {open ? <X size={17} /> : <Menu size={17} />}
        </button>
      </nav>

      {/* panel mobilny */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="absolute inset-x-3 top-[68px] rounded-card border border-white/10 bg-void/85 p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,1)] backdrop-blur-[18px] backdrop-saturate-150 md:hidden"
      >
        <ul className="flex flex-col">
          {navItems.slice(1).map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={[
                  'block rounded-ctl px-4 py-3 text-sm transition-colors',
                  active === item.id
                    ? 'bg-violet-hi/[0.12] text-text'
                    : 'text-text-dim hover:bg-white/[0.04] hover:text-text',
                ].join(' ')}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
