import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { stats } from '../data/content';
import { useCountUp } from '../lib/hooks';
import IconChip from '../components/IconChip';
import Section, { Reveal, SectionHeading } from '../components/Section';
import Halftone from '../components/Halftone';

type Stat = (typeof stats)[number];

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-90px' });
  const n = useCountUp(stat.value, inView, 1700 + index * 160);

  // pozycja 3 to napis "UGC" - nie liczbowa, wiec bez count-upa
  const display = 'display' in stat && stat.display ? stat.display : Math.round(n).toString();

  return (
    <div
      ref={ref}
      className="glass glass-hover group relative overflow-hidden rounded-card p-7 sm:p-8"
    >
      {/* subtelny halftone wewnatrz karty */}
      <Halftone className="pointer-events-none absolute inset-0 opacity-30" />

      {/* poswiata na hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-card opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(120% 80% at 50% 0%, rgba(180,92,217,0.14), transparent 62%)',
        }}
      />

      <div className="relative">
        <IconChip src={stat.icon} alt={stat.iconAlt} size={54} />

        <p
          className="num-gradient mt-7 whitespace-nowrap font-display text-[clamp(2.5rem,6vw,5.25rem)] font-bold leading-[0.9] tracking-[-0.045em]"
          aria-hidden="true"
        >
          {display}
          {stat.suffix}
        </p>
        {/* czytelna wersja dla czytnikow ekranu - bez animowanej liczby */}
        <span className="sr-only">
          {'display' in stat && stat.display ? stat.display : stat.value}
          {stat.suffix} {stat.label}
        </span>

        <h3 className="mt-6 text-lg font-semibold tracking-tight text-text">{stat.label}</h3>
        <p className="mt-2 text-sm leading-relaxed text-text-dim">{stat.caption}</p>
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <Section id="stats">
      <SectionHeading
        eyebrow="Numbers"
        title="My Overall Statistics"
        lead="Everything I have shipped so far — not just the projects listed below."
        icon="/icons/stats.png"
        iconAlt="Stats icon"
      />

      <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.09}>
            <StatCard stat={stat} index={i} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
