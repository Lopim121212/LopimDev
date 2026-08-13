import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { profile, showreel } from '../data/content';
import { asset } from '../lib/asset';
import { usePrefersReducedMotion } from '../lib/hooks';
import MagneticButton from '../components/MagneticButton';
import Sparkle from '../components/Sparkle';
import Halftone from '../components/Halftone';

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32 sm:pt-36"
    >
      {/* showreel jako przyciemnione tlo */}
      {showreel.src && (
        <div aria-hidden="true" className="absolute inset-0">
          <video
            className="h-full w-full object-cover opacity-[0.22]"
            src={asset(showreel.src)}
            poster={asset(showreel.poster)}
            autoPlay={!reduced}
            muted
            loop
            playsInline
            preload="metadata"
          />
          {/* wygaszenie do czerni: srodek i dol */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgba(8,8,10,0.55),rgba(8,8,10,0.94)_70%,#08080A_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-void to-transparent" />
        </div>
      )}

      {/* halftone */}
      <Halftone dense className="pointer-events-none absolute inset-0 opacity-70" />

      {/* powolny fioletowy oddech w tle */}
      {!reduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[90px]"
          style={{
            background:
              'radial-gradient(circle, rgba(139,63,168,0.20) 0%, rgba(232,98,44,0.07) 45%, transparent 68%)',
          }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.7, 0.45] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      <div className="shell relative">
        {/* status */}
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Sparkle size={13} className="text-white" />
          {profile.available ? 'Open for collaboration' : 'Currently busy'}
          <span aria-hidden="true" className="mx-1 hidden h-px w-8 bg-white/20 sm:block" />
          <span className="hidden sm:inline">{profile.location}</span>
        </motion.p>

        {/* nick */}
        <motion.h1
          className="glow-text mt-6 font-display text-[clamp(3rem,13vw,9.5rem)] font-bold leading-[0.86] tracking-[-0.045em]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: EASE }}
        >
          {profile.name}
        </motion.h1>

        {/* podtytul */}
        <motion.div
          className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
        >
          <Sparkle size={16} className="text-white" delay={0.6} />
          <p className="font-display text-[clamp(1.05rem,2.5vw,1.6rem)] font-semibold tracking-tight text-text">
            {profile.tagline}
          </p>
        </motion.div>

        <motion.p
          className="mt-5 max-w-xl text-base leading-relaxed text-text-dim sm:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        >
          {profile.heroLine}
        </motion.p>

        {/* CTA */}
        <motion.div
          className="mt-11 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: EASE }}
        >
          <MagneticButton href="#games">
            <img
              src={asset('/icons/rocket.png')}
              alt=""
              aria-hidden="true"
              width={22}
              height={22}
              className="h-[22px] w-[22px] drop-shadow-[0_3px_8px_rgba(0,0,0,0.6)]"
            />
            View projects
          </MagneticButton>

          <MagneticButton href="#contact" variant="ghost">
            Contact
          </MagneticButton>
        </motion.div>
      </div>

      {/* strzalka w dol */}
      <motion.a
        href="#stats"
        aria-label="Scroll to stats"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 rounded-pill border border-white/10 bg-white/[0.03] p-3 text-text-dim backdrop-blur transition-colors hover:text-text sm:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
      >
        <motion.span
          className="block"
          animate={reduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
