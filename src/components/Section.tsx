import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import Sparkle from './Sparkle';
import IconChip from './IconChip';
import Halftone from './Halftone';

/* ---------------------------------------------------------- scroll reveal -- */

export function Reveal({
  children,
  delay = 0,
  y = 26,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------- separator -- */

export function StripeDivider() {
  return (
    <div aria-hidden="true" className="relative h-px w-full">
      <div className="pattern-stripes fade-x absolute inset-x-0 -top-3 h-6" />
      <div className="fade-x absolute inset-x-0 top-0 h-px bg-white/10" />
    </div>
  );
}

/* ------------------------------------------------------------ naglowek -- */

export function SectionHeading({
  eyebrow,
  title,
  lead,
  icon,
  iconAlt,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  icon?: string;
  iconAlt?: string;
}) {
  return (
    <Reveal className="mb-12 sm:mb-16">
      <p className="eyebrow">
        <Sparkle size={13} className="text-white" />
        {eyebrow}
      </p>

      <div className="mt-4 flex items-center gap-4">
        {icon && iconAlt && <IconChip src={icon} alt={iconAlt} size={54} />}
        <h2 className="glow-text text-[clamp(2rem,5vw,3.25rem)] leading-[1.05]">{title}</h2>
      </div>

      {lead && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-dim sm:text-lg">{lead}</p>
      )}
    </Reveal>
  );
}

/* --------------------------------------------------------------- sekcja -- */

export default function Section({
  id,
  children,
  className = '',
  halftone = true,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  halftone?: boolean;
}) {
  return (
    <section id={id} className={`relative scroll-mt-24 py-24 sm:py-32 ${className}`}>
      {halftone && (
        <Halftone className="pointer-events-none absolute inset-0 opacity-40" />
      )}
      <div className="shell relative">{children}</div>
    </section>
  );
}
